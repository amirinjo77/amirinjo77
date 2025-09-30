import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';
import { Input } from '../ui/input';

const Header = ({ onSearch, onMenuToggle }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setSearchOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md transition-all duration-300">
      <div className="flex items-center justify-between px-4 md:px-16 py-4">
        {/* Left Section */}
        <div className="flex items-center space-x-8">
          {/* Netflix Logo */}
          <div className="text-red-600 text-2xl md:text-3xl font-bold">
            NETFLIX
          </div>
          
          {/* Navigation Menu - Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-white hover:text-gray-300 transition-colors">Home</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">TV Shows</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Movies</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">New & Popular</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">My List</a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={onMenuToggle}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="flex items-center">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center bg-black/80 border border-gray-700 rounded-md px-3 py-1">
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none text-white placeholder-gray-400 w-64 focus:ring-0 focus:outline-none"
                  autoFocus
                />
                <button type="submit" className="ml-2 text-white hover:text-gray-300">
                  <Search size={20} />
                </button>
                <button 
                  type="button" 
                  onClick={() => setSearchOpen(false)}
                  className="ml-2 text-gray-400 hover:text-white"
                >
                  ×
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="text-white hover:text-gray-300 transition-colors"
              >
                <Search size={20} />
              </button>
            )}
          </div>

          {/* Notifications */}
          <button className="text-white hover:text-gray-300 transition-colors">
            <Bell size={20} />
          </button>

          {/* Profile */}
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
            <ChevronDown size={16} className="text-white" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;