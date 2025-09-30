import React, { useState, useEffect } from 'react';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { Button } from '../ui/button';
import { tmdbApi } from '../../services/tmdbApi';

const HeroSection = ({ onMovieSelect }) => {
  const [heroMovie, setHeroMovie] = useState(null);
  const [isMuted, setIsMuted] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeroMovie = async () => {
      try {
        const trending = await tmdbApi.getTrending();
        if (trending && trending.length > 0) {
          // Get a random movie from top 5 trending
          const randomMovie = trending[Math.floor(Math.random() * Math.min(5, trending.length))];
          setHeroMovie(randomMovie);
        }
      } catch (error) {
        console.error('Error fetching hero movie:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroMovie();
  }, []);

  if (loading || !heroMovie) {
    return (
      <div className="relative h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  const backdropUrl = tmdbApi.getBackdropUrl(heroMovie.backdrop_path);

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={backdropUrl}
          alt={heroMovie.title || heroMovie.name}
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-4 md:px-16">
        <div className="max-w-2xl">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
            {heroMovie.title || heroMovie.name}
          </h1>

          {/* Overview */}
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed drop-shadow-lg line-clamp-3">
            {heroMovie.overview}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4 mb-8">
            <Button
              onClick={() => onMovieSelect(heroMovie)}
              className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-semibold flex items-center space-x-2 transition-all duration-200 hover:scale-105"
            >
              <Play size={24} fill="currentColor" />
              <span>Play</span>
            </Button>

            <Button
              variant="outline"
              onClick={() => onMovieSelect(heroMovie)}
              className="border-gray-400 text-white hover:bg-white hover:text-black px-8 py-3 text-lg font-semibold flex items-center space-x-2 bg-gray-600/30 backdrop-blur-sm transition-all duration-200 hover:scale-105"
            >
              <Info size={20} />
              <span>More Info</span>
            </Button>
          </div>

          {/* Movie Info */}
          <div className="flex items-center space-x-4 text-sm text-gray-300">
            <span className="bg-gray-600/60 px-2 py-1 rounded backdrop-blur-sm">
              {heroMovie.vote_average?.toFixed(1)} ★
            </span>
            <span>{heroMovie.release_date?.split('-')[0] || heroMovie.first_air_date?.split('-')[0]}</span>
            <span className="bg-gray-600/60 px-2 py-1 rounded backdrop-blur-sm">HD</span>
          </div>
        </div>
      </div>

      {/* Mute Button */}
      <div className="absolute bottom-8 right-8 z-10">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsMuted(!isMuted)}
          className="rounded-full border-white/30 text-white hover:bg-white hover:text-black bg-black/20 backdrop-blur-sm"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </Button>
      </div>
    </div>
  );
};

export default HeroSection;