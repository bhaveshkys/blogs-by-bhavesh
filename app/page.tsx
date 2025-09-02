'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Moon, Sun, Search } from 'lucide-react';
import { getRecentPosts } from '@/lib/strapi';
import { BlogPost } from '@/types/strapi';

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        const posts = await getRecentPosts(5);
        setRecentPosts(posts);
      } catch (error) {
        console.error('Error fetching recent posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentPosts();
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen font-mono transition-colors duration-300 ${
      isDarkMode ? 'bg-black text-white' : 'bg-white text-black'
    }`}>
      {/* Navigation */}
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
              <Link href="/about" className={`hover:opacity-70 transition-opacity ${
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
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
            Bhavesh
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Hi my name is bhavesh and i will share things i find intresting
          </p>
        </section>

        {/* Recent Blogs Section */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
            Recent Blogs
          </h2>
          
          {loading ? (
            <div className="text-center py-8">
              <p>Loading recent posts...</p>
            </div>
          ) : recentPosts.length > 0 ? (
            <div className="grid gap-8 md:gap-12">
              {recentPosts.map((post) => (
                <article key={post.id} className={`border-b pb-8 transition-colors duration-300 ${
                  isDarkMode ? 'border-gray-800' : 'border-gray-200'
                }`}>
                  <Link href={`/blog/${post.slug}`} className="block group">
                    <h3 className={`text-xl md:text-2xl font-bold mb-3 group-hover:underline transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-black'
                    }`}>
                      {post.title}
                    </h3>
                    <p className={`text-sm mb-3 transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className={`leading-relaxed transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {post.content.replace(/<[^>]*>/g, '').substring(0, 200)}...
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className={`transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                No recent posts available. Check back later!
              </p>
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link 
              href="/blog" 
              className={`inline-block px-6 py-3 border font-medium hover:bg-opacity-10 transition-all duration-300 ${
                isDarkMode 
                  ? 'border-white text-white hover:bg-white' 
                  : 'border-black text-black hover:bg-black'
              }`}
            >
              View All Articles
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}