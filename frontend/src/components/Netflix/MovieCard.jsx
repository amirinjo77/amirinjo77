import React, { useState } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';
import { tmdbApi } from '../../services/tmdbApi';

const MovieCard = ({ movie, onMovieSelect, size = 'normal' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const imageUrl = tmdbApi.getImageUrl(movie.poster_path, size === 'large' ? 'w780' : 'w500');
  const title = movie.title || movie.name;
  const year = movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0];

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <div 
      className={`group relative cursor-pointer transition-all duration-300 ${
        size === 'large' ? 'min-w-[300px]' : 'min-w-[200px]'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onMovieSelect(movie)}
    >
      {/* Movie Poster */}
      <div className="relative overflow-hidden rounded-md">
        {!imageLoaded && (
          <div className={`bg-gray-800 animate-pulse rounded-md ${
            size === 'large' ? 'aspect-[2/3] w-[300px]' : 'aspect-[2/3] w-[200px]'
          }`} />
        )}
        <img
          src={imageUrl}
          alt={title}
          onLoad={handleImageLoad}
          className={`w-full transition-all duration-300 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0 absolute top-0 left-0'
          } ${size === 'large' ? 'aspect-[2/3] w-[300px]' : 'aspect-[2/3] w-[200px]'} object-cover rounded-md`}
        />
        
        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md flex items-end`}>
          <div className="p-4 w-full">
            <h3 className="text-white font-semibold text-sm mb-2 line-clamp-1">
              {title}
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button
                  size="sm"
                  className="bg-white text-black hover:bg-gray-200 p-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMovieSelect(movie);
                  }}
                >
                  <Play size={16} fill="currentColor" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white text-white hover:bg-white hover:text-black p-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Plus size={16} />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white text-white hover:bg-white hover:text-black p-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ThumbsUp size={16} />
                </Button>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-white text-white hover:bg-white hover:text-black p-2"
                onClick={(e) => {
                  e.stopPropagation();
                  onMovieSelect(movie);
                }}
              >
                <ChevronDown size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Movie Info */}
      <div className="mt-2">
        <h3 className="text-white text-sm font-medium line-clamp-1 mb-1">
          {title}
        </h3>
        <div className="flex items-center space-x-2 text-xs text-gray-400">
          {movie.vote_average && (
            <span className="text-green-500">
              {movie.vote_average.toFixed(1)} ★
            </span>
          )}
          {year && <span>{year}</span>}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;