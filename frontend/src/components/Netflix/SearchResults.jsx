import React from 'react';
import MovieCard from './MovieCard';

const SearchResults = ({ results, query, onMovieSelect, onClose }) => {
  if (!results || results.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-24 px-4 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-white text-2xl md:text-3xl font-bold">
              Search Results for "{query}"
            </h1>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Clear Search
            </button>
          </div>
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No results found for "{query}"</p>
          </div>
        </div>
      </div>
    );
  }

  // Filter out items without posters
  const validResults = results.filter(item => 
    item.poster_path && 
    (item.media_type === 'movie' || item.media_type === 'tv' || item.title || item.name)
  );

  return (
    <div className="min-h-screen bg-black pt-24 px-4 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-white text-2xl md:text-3xl font-bold">
            Search Results for "{query}"
          </h1>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-sm underline"
          >
            Clear Search
          </button>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {validResults.map((item) => (
            <MovieCard
              key={item.id}
              movie={item}
              onMovieSelect={onMovieSelect}
              size="normal"
            />
          ))}
        </div>

        {/* Results Count */}
        <div className="mt-8 text-center">
          <p className="text-gray-400">
            Showing {validResults.length} of {results.length} results
          </p>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;