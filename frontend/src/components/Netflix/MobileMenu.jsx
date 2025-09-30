import React from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';

const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Menu Content */}
      <div className="relative bg-black w-80 h-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-red-600 text-2xl font-bold">
            NETFLIX
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-gray-800"
          >
            <X size={24} />
          </Button>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-6">
          <a 
            href="#" 
            className="block text-white text-xl hover:text-gray-300 transition-colors"
            onClick={onClose}
          >
            Home
          </a>
          <a 
            href="#" 
            className="block text-gray-400 text-xl hover:text-white transition-colors"
            onClick={onClose}
          >
            TV Shows
          </a>
          <a 
            href="#" 
            className="block text-gray-400 text-xl hover:text-white transition-colors"
            onClick={onClose}
          >
            Movies
          </a>
          <a 
            href="#" 
            className="block text-gray-400 text-xl hover:text-white transition-colors"
            onClick={onClose}
          >
            New & Popular
          </a>
          <a 
            href="#" 
            className="block text-gray-400 text-xl hover:text-white transition-colors"
            onClick={onClose}
          >
            My List
          </a>
        </nav>

        {/* Profile Section */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center">
              <span className="text-white font-medium">U</span>
            </div>
            <div>
              <p className="text-white font-medium">User</p>
              <p className="text-gray-400 text-sm">Switch Profile</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;