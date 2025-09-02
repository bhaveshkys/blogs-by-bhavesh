'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

export default function NotFound() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen font-mono transition-colors duration-300 ${
      isDarkMode ? 'bg-black text-white' : 'bg-white text-black'
    }`}>
      {/* Navigation Bar */}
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
              <Link href="/" className={`hover:opacity-70 transition-opacity ${
                isDarkMode ? 'text-white' : 'text-black'
              }`}>
                Home
              </Link>
              <Link href="/about" className={`hover:opacity-70 transition-opacity ${
                isDarkMode ? 'text-white' : 'text-black'
              }`}>
                About
              </Link>
              <Link href="/blog" className={`hover:opacity-70 transition-opacity font-semibold ${
                isDarkMode ? 'text-white' : 'text-black'
              }`}>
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

      {/* Not Found Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="text-center max-w-lg mx-auto px-4">
          <h1 className={`text-4xl font-bold mb-6 ${
            isDarkMode ? 'text-white' : 'text-black'
          }`}>
            Article Not Found
          </h1>
          <p className={`mb-8 text-lg ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            I have not written an article about this but here enjoy a drawing of my dogs
          </p>
          
          {/* Dog Image */}
          <div className="mb-8 flex justify-center">
            <div className={`border-2 p-4 transition-colors duration-300 ${
              isDarkMode ? 'border-white' : 'border-black'
            }`}>
              <Image
                src="/assets/notFoundDogs.PNG"
                alt="Drawing of Bhavesh's dogs"
                width={400}
                height={300}
                className="max-w-full h-auto"
                priority
              />
            </div>
          </div>
          
          <Link 
            href="/blog"
            className={`inline-flex items-center px-6 py-3 border font-medium transition-colors duration-300 ${
              isDarkMode 
                ? 'border-white text-white hover:bg-white hover:text-black' 
                : 'border-black text-black hover:bg-black hover:text-white'
            }`}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>
    </div>
  );
}