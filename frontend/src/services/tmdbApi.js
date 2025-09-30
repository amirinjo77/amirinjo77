const TMDB_API_KEYS = [
  'c8dea14dc917687ac631a52620e4f7ad',
  '3cb41ecea3bf606c56552db3d17adefd'
];

let currentKeyIndex = 0;

const getApiKey = () => {
  return TMDB_API_KEYS[currentKeyIndex];
};

const switchApiKey = () => {
  currentKeyIndex = (currentKeyIndex + 1) % TMDB_API_KEYS.length;
  console.log('Switched to API key index:', currentKeyIndex);
};

const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const makeApiCall = async (url) => {
  try {
    const response = await fetch(url);
    if (response.status === 429) {
      // Rate limit reached, switch API key
      switchApiKey();
      const newUrl = url.replace(/api_key=[\w]+/, `api_key=${getApiKey()}`);
      return await fetch(newUrl);
    }
    return response;
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
};

export const tmdbApi = {
  // Get trending movies
  getTrending: async () => {
    const response = await makeApiCall(`${BASE_URL}/trending/movie/week?api_key=${getApiKey()}`);
    const data = await response.json();
    return data.results;
  },

  // Get popular movies
  getPopular: async () => {
    const response = await makeApiCall(`${BASE_URL}/movie/popular?api_key=${getApiKey()}`);
    const data = await response.json();
    return data.results;
  },

  // Get top rated movies
  getTopRated: async () => {
    const response = await makeApiCall(`${BASE_URL}/movie/top_rated?api_key=${getApiKey()}`);
    const data = await response.json();
    return data.results;
  },

  // Get popular TV shows
  getPopularTv: async () => {
    const response = await makeApiCall(`${BASE_URL}/tv/popular?api_key=${getApiKey()}`);
    const data = await response.json();
    return data.results;
  },

  // Get movie/TV details with videos
  getDetails: async (id, type = 'movie') => {
    const response = await makeApiCall(`${BASE_URL}/${type}/${id}?api_key=${getApiKey()}&append_to_response=videos,credits`);
    const data = await response.json();
    return data;
  },

  // Search movies and TV shows
  search: async (query) => {
    const response = await makeApiCall(`${BASE_URL}/search/multi?api_key=${getApiKey()}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
  },

  // Get image URL
  getImageUrl: (path, size = 'w500') => {
    if (!path) return '/api/placeholder/400/600';
    return `${IMAGE_BASE_URL}/${size}${path}`;
  },

  // Get backdrop URL
  getBackdropUrl: (path, size = 'original') => {
    if (!path) return '/api/placeholder/1920/1080';
    return `${IMAGE_BASE_URL}/${size}${path}`;
  },

  // Get YouTube trailer URL
  getTrailerUrl: (videos) => {
    if (!videos || !videos.results) return null;
    
    const trailer = videos.results.find(
      video => video.type === 'Trailer' && video.site === 'YouTube'
    );
    
    if (trailer) {
      return `https://www.youtube.com/embed/${trailer.key}?autoplay=1&controls=1&rel=0`;
    }
    
    return null;
  }
};