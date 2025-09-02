'use client';

import Link from 'next/link';
import { BlogPost } from '@/types/strapi';
import { getAllPosts } from '@/lib/strapi';
import { useState, useEffect } from 'react';

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export default function BlogPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const fetchedPosts = await getAllPosts();
        setPosts(fetchedPosts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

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

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="mb-16">
          <h1 className={`text-4xl font-bold mb-4 ${
            isDarkMode ? 'text-white' : 'text-black'
          }`}>
            Articles
          </h1>
          <div className={`w-16 h-px ${
            isDarkMode ? 'bg-white' : 'bg-black'
          }`}></div>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
              Loading articles...
            </p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16">
            <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
              No articles yet. Check back soon.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.id} className={`border-b pb-8 ${
                isDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <Link href={`/blog/${post.slug}`} className="block group">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className={`text-xl font-bold group-hover:underline ${
                      isDarkMode ? 'text-white' : 'text-black'
                    }`}>
                      {post.title}
                    </h2>
                    <time className={`text-sm ml-4 flex-shrink-0 ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {formatDate(post.publishedAt)}
                    </time>
                  </div>
                  {post.content && (
                    <p className={`leading-relaxed line-clamp-2 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-800'
                    }`}>
                      {post.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
                    </p>
                  )}
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}