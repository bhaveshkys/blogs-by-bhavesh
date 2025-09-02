'use client';

import Link from 'next/link';
import { useState } from 'react';

interface NavbarProps {
  currentPage?: 'home' | 'about' | 'blog';
}

export default function Navbar({ currentPage }: NavbarProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // Toggle dark class on document element
    document.documentElement.classList.toggle('dark');
  };

  return (
    <nav className={`border-b transition-colors duration-300 ${
      isDarkMode ? 'border-white' : 'border-black'
    }`}>
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left side - Name and Navigation */}
        <div className="flex items-center space-x-8">
          <Link href="/" className="text-xl font-bold">
            Bhavesh
          </Link>
          <div className="hidden md:flex space-x-6">
            <Link 
              href="/" 
              className={`hover:opacity-70 transition-opacity ${
                currentPage === 'home' ? 'font-semibold' : ''
              } ${isDarkMode ? 'text-white' : 'text-black'}`}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className={`hover:opacity-70 transition-opacity ${
                currentPage === 'about' ? 'font-semibold' : ''
              } ${isDarkMode ? 'text-white' : 'text-black'}`}
            >
              About
            </Link>
            <Link 
              href="/blog" 
              className={`hover:opacity-70 transition-opacity ${
                currentPage === 'blog' ? 'font-semibold' : ''
              } ${isDarkMode ? 'text-white' : 'text-black'}`}
            >
              Articles
            </Link>
          </div>
        </div>

        {/* Right side - Controls */}
        <div className="flex items-center space-x-4">
          <button className={`hover:opacity-70 transition-opacity ${
            isDarkMode ? 'text-white' : 'text-black'
          }`}>
            Login
          </button>
          <button className={`hover:opacity-70 transition-opacity ${
            isDarkMode ? 'text-white' : 'text-black'
          }`}>
            Search
          </button>
          <button 
            onClick={toggleDarkMode}
            className={`px-3 py-1 border transition-colors duration-300 ${
              isDarkMode 
                ? 'border-white text-white hover:bg-white hover:text-black' 
                : 'border-black text-black hover:bg-black hover:text-white'
            }`}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  );
}