import React, { useState, useEffect } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import MovieRow from './MovieRow';
import MovieModal from './MovieModal';
import MobileMenu from './MobileMenu';
import SearchResults from './SearchResults';
import { tmdbApi } from '../../services/tmdbApi';

const NetflixApp = () => {
  // State management
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Movie data state
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [popularTvShows, setPopularTvShows] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all movie data on component mount
  useEffect(() => {
    const fetchAllMovies = async () => {
      setLoading(true);
      try {
        const [trending, popular, topRated, popularTv] = await Promise.all([
          tmdbApi.getTrending(),
          tmdbApi.getPopular(),
          tmdbApi.getTopRated(),
          tmdbApi.getPopularTv()
        ]);

        setTrendingMovies(trending);
        setPopularMovies(popular);
        setTopRatedMovies(topRated);
        setPopularTvShows(popularTv);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllMovies();
  }, []);

  // Handle movie selection
  const handleMovieSelect = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  // Handle modal close
  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  // Handle search
  const handleSearch = async (query) => {
    try {
      const results = await tmdbApi.search(query);
      setSearchResults(results);
      setSearchQuery(query);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    }
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearchResults(null);
    setSearchQuery('');
  };

  // Handle mobile menu toggle
  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-4xl font-bold mb-4">NETFLIX</div>
          <div className="text-white">Loading amazing content...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <Header 
        onSearch={handleSearch}
        onMenuToggle={handleMobileMenuToggle}
      />

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content */}
      {searchResults ? (
        // Search Results Page
        <SearchResults 
          results={searchResults}
          query={searchQuery}
          onMovieSelect={handleMovieSelect}
          onClose={handleClearSearch}
        />
      ) : (
        // Home Page
        <>
          {/* Hero Section */}
          <HeroSection onMovieSelect={handleMovieSelect} />

          {/* Movie Rows */}
          <div className="relative -mt-32 z-10 pb-16">
            <MovieRow
              title="Trending Now"
              movies={trendingMovies}
              onMovieSelect={handleMovieSelect}
              size="large"
            />

            <MovieRow
              title="Popular Movies"
              movies={popularMovies}
              onMovieSelect={handleMovieSelect}
            />

            <MovieRow
              title="Top Rated Movies"
              movies={topRatedMovies}
              onMovieSelect={handleMovieSelect}
            />

            <MovieRow
              title="Popular TV Shows"
              movies={popularTvShows}
              onMovieSelect={handleMovieSelect}
            />
          </div>
        </>
      )}

      {/* Movie Details Modal */}
      <MovieModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={handleModalClose}
      />

      {/* Global Styles */}
      <style jsx global>{`
        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
        }
        .line-clamp-3 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
        }
      `}</style>
    </div>
  );
};

export default NetflixApp;