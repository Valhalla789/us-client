import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-700">
              Dynamic Plumbing & Maintenance
            </h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-700 font-medium">Home</a>
            <a href="#services" className="text-gray-700 hover:text-blue-700 font-medium">Services</a>
            <a href="#gallery" className="text-gray-700 hover:text-blue-700 font-medium">Gallery</a>
            <a href="#testimonials" className="text-gray-700 hover:text-blue-700 font-medium">Reviews</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-700 font-medium">Contact</a>
            <a href="tel:+1234567890" className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors flex items-center gap-2">
              <Phone size={16} />
              Call Now
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-700 font-medium">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-700 font-medium">Services</a>
              <a href="#gallery" className="text-gray-700 hover:text-blue-700 font-medium">Gallery</a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-700 font-medium">Reviews</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-700 font-medium">Contact</a>
              <a href="tel:+1234567890" className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors flex items-center gap-2 w-fit">
                <Phone size={16} />
                Call Now
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;