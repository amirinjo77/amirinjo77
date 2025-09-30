import React, { useState, useEffect } from 'react';
import { X, Play, Plus, ThumbsUp, ThumbsDown, Volume2, VolumeX } from 'lucide-react';
import { Button } from '../ui/button';
import { Dialog, DialogContent } from '../ui/dialog';
import { tmdbApi } from '../../services/tmdbApi';

const MovieModal = ({ movie, isOpen, onClose }) => {
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    if (isOpen && movie) {
      fetchMovieDetails();
    }
  }, [isOpen, movie]);

  const fetchMovieDetails = async () => {
    setLoading(true);
    try {
      const type = movie.media_type === 'tv' || movie.first_air_date ? 'tv' : 'movie';
      const details = await tmdbApi.getDetails(movie.id, type);
      setMovieDetails(details);
    } catch (error) {
      console.error('Error fetching movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!movie) return null;

  const backdropUrl = tmdbApi.getBackdropUrl(movie.backdrop_path);
  const posterUrl = tmdbApi.getImageUrl(movie.poster_path);
  const title = movie.title || movie.name;
  const year = movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0];
  
  const trailerUrl = movieDetails?.videos ? tmdbApi.getTrailerUrl(movieDetails.videos) : null;

  const handlePlayTrailer = () => {
    if (trailerUrl) {
      setShowTrailer(true);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-black border-none p-0 overflow-hidden">
        <div className="relative">
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white rounded-full"
          >
            <X size={24} />
          </Button>

          {/* Header with Backdrop/Trailer */}
          <div className="relative h-96 overflow-hidden">
            {showTrailer && trailerUrl ? (
              <iframe
                src={trailerUrl}
                title={`${title} Trailer`}
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={backdropUrl}
                  alt={title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </>
            )}

            {/* Controls */}
            <div className="absolute bottom-8 left-8 right-8">
              <h1 className="text-white text-3xl font-bold mb-4">{title}</h1>
              
              <div className="flex items-center space-x-4">
                <Button
                  onClick={handlePlayTrailer}
                  disabled={!trailerUrl}
                  className="bg-white text-black hover:bg-gray-200 px-6 py-3 text-lg font-semibold flex items-center space-x-2"
                >
                  <Play size={20} fill="currentColor" />
                  <span>{showTrailer ? 'Playing' : 'Play'}</span>
                </Button>

                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-4 py-3 bg-gray-600/30 backdrop-blur-sm"
                >
                  <Plus size={20} />
                </Button>

                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-4 py-3 bg-gray-600/30 backdrop-blur-sm"
                >
                  <ThumbsUp size={20} />
                </Button>

                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black px-4 py-3 bg-gray-600/30 backdrop-blur-sm"
                >
                  <ThumbsDown size={20} />
                </Button>

                {!showTrailer && (
                  <Button
                    variant="outline"
                    onClick={() => setIsMuted(!isMuted)}
                    className="border-white text-white hover:bg-white hover:text-black px-4 py-3 bg-gray-600/30 backdrop-blur-sm ml-auto"
                  >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Movie Details */}
          <div className="p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="md:col-span-2">
                {/* Movie Info */}
                <div className="flex items-center space-x-4 mb-4 text-sm">
                  <span className="text-green-500 font-semibold">
                    {movie.vote_average?.toFixed(1)} ★
                  </span>
                  {year && <span>{year}</span>}
                  {movieDetails?.runtime && (
                    <span>{Math.floor(movieDetails.runtime / 60)}h {movieDetails.runtime % 60}m</span>
                  )}
                  <span className="border border-gray-500 px-2 py-1 text-xs">HD</span>
                </div>

                {/* Overview */}
                <p className="text-gray-300 leading-relaxed mb-6">
                  {movie.overview}
                </p>

                {/* Cast */}
                {movieDetails?.credits?.cast && (
                  <div className="mb-4">
                    <span className="text-gray-400 text-sm">Cast: </span>
                    <span className="text-gray-300 text-sm">
                      {movieDetails.credits.cast
                        .slice(0, 5)
                        .map(actor => actor.name)
                        .join(', ')}
                    </span>
                  </div>
                )}

                {/* Genres */}
                {movieDetails?.genres && (
                  <div className="mb-4">
                    <span className="text-gray-400 text-sm">Genres: </span>
                    <span className="text-gray-300 text-sm">
                      {movieDetails.genres.map(genre => genre.name).join(', ')}
                    </span>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                {/* Poster */}
                <img
                  src={posterUrl}
                  alt={title}
                  className="w-full rounded-md"
                />

                {/* Additional Info */}
                {movieDetails?.production_companies && movieDetails.production_companies.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Production</h4>
                    <p className="text-gray-400 text-sm">
                      {movieDetails.production_companies[0].name}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MovieModal;