from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime
import httpx
import asyncio


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# TMDB Configuration
TMDB_API_KEYS = [
    'c8dea14dc917687ac631a52620e4f7ad',
    '3cb41ecea3bf606c56552db3d17adefd'
]
current_key_index = 0
TMDB_BASE_URL = 'https://api.themoviedb.org/3'

def get_tmdb_api_key():
    global current_key_index
    return TMDB_API_KEYS[current_key_index]

def switch_tmdb_api_key():
    global current_key_index
    current_key_index = (current_key_index + 1) % len(TMDB_API_KEYS)
    logger.info(f'Switched to TMDB API key index: {current_key_index}')

async def make_tmdb_request(endpoint: str, params: dict = None):
    """Make requests to TMDB API with error handling and key rotation"""
    if params is None:
        params = {}
    
    params['api_key'] = get_tmdb_api_key()
    url = f"{TMDB_BASE_URL}/{endpoint}"
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url, params=params, timeout=10.0)
            
            if response.status_code == 429:  # Rate limit
                switch_tmdb_api_key()
                params['api_key'] = get_tmdb_api_key()
                response = await client.get(url, params=params, timeout=10.0)
            
            response.raise_for_status()
            return response.json()
            
        except httpx.HTTPError as e:
            logger.error(f"TMDB API request failed: {e}")
            raise HTTPException(status_code=500, detail=f"TMDB API error: {str(e)}")

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# TMDB Proxy Endpoints
@api_router.get("/tmdb/trending")
async def get_trending():
    """Get trending movies for the week"""
    return await make_tmdb_request("trending/movie/week")

@api_router.get("/tmdb/popular")
async def get_popular_movies():
    """Get popular movies"""
    return await make_tmdb_request("movie/popular")

@api_router.get("/tmdb/top-rated")
async def get_top_rated():
    """Get top rated movies"""
    return await make_tmdb_request("movie/top_rated")

@api_router.get("/tmdb/tv/popular")
async def get_popular_tv():
    """Get popular TV shows"""
    return await make_tmdb_request("tv/popular")

@api_router.get("/tmdb/details/{media_type}/{media_id}")
async def get_details(media_type: str, media_id: int):
    """Get movie or TV show details with videos and credits"""
    endpoint = f"{media_type}/{media_id}"
    params = {"append_to_response": "videos,credits"}
    return await make_tmdb_request(endpoint, params)

@api_router.get("/tmdb/search")
async def search_multi(q: str):
    """Search for movies and TV shows"""
    params = {"query": q}
    return await make_tmdb_request("search/multi", params)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
