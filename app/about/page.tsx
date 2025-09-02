'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AboutPage() {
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
        isDarkMode ? 'border-gray-800' : 'border-gray-200'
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
              <Link href="/about" className={`hover:opacity-70 transition-opacity font-semibold ${
                isDarkMode ? 'text-white' : 'text-black'
              }`}>
                About
              </Link>
              <Link href="/blog" className={`hover:opacity-70 transition-opacity ${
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

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-16">
          <h1 className={`text-4xl md:text-6xl font-bold mb-4 tracking-tight ${
            isDarkMode ? 'text-white' : 'text-black'
          }`}>
            About
          </h1>
          <div className={`w-16 h-px ${
            isDarkMode ? 'bg-white' : 'bg-black'
          }`}></div>
        </div>

        {/* About Content */}
        <section className="space-y-8">
          <div className={`text-lg md:text-xl leading-relaxed ${
            isDarkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            <p className="mb-6">
              <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>
                Full Stack Developer
              </span>{' '}
              who loves crafting digital experiences with modern technologies and creative solutions. 
              My journey spans across web development, hardware tinkering, and UI/UX design.
            </p>
            
            <p>
              When I'm not coding, you'll find me exploring the latest tech trends, building innovative projects, 
              or diving deep into the intersection of hardware and software development.
            </p>
          </div>

          {/* Skills/Interests Section */}
          <div className="mt-12">
            <h2 className={`text-2xl md:text-3xl font-bold mb-6 ${
              isDarkMode ? 'text-white' : 'text-black'
            }`}>
              What I Do
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className={`p-6 border transition-colors duration-300 ${
                isDarkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-gray-50'
              }`}>
                <h3 className={`text-lg font-bold mb-3 ${
                  isDarkMode ? 'text-white' : 'text-black'
                }`}>
                  Web Development
                </h3>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Building modern web applications with cutting-edge technologies
                </p>
              </div>
              
              <div className={`p-6 border transition-colors duration-300 ${
                isDarkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-gray-50'
              }`}>
                <h3 className={`text-lg font-bold mb-3 ${
                  isDarkMode ? 'text-white' : 'text-black'
                }`}>
                  UI/UX Design
                </h3>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Crafting intuitive and beautiful digital experiences
                </p>
              </div>
              
              <div className={`p-6 border transition-colors duration-300 ${
                isDarkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-gray-50'
              }`}>
                <h3 className={`text-lg font-bold mb-3 ${
                  isDarkMode ? 'text-white' : 'text-black'
                }`}>
                  Hardware Tinkering
                </h3>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Exploring the intersection of hardware and software
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <p className={`text-lg mb-6 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Interested in my work? Check out my latest articles.
            </p>
            <Link 
              href="/blog" 
              className={`inline-block px-6 py-3 border font-medium hover:bg-opacity-10 transition-all duration-300 ${
                isDarkMode 
                  ? 'border-white text-white hover:bg-white' 
                  : 'border-black text-black hover:bg-black'
              }`}
            >
              Read My Articles
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}