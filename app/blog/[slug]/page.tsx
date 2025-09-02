

import Link from 'next/link';
import { BlogPost } from '@/types/strapi';
import { getPostBySlug, getAllPostSlugs } from '@/lib/strapi';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import MarkdownRenderer from '@/components/MarkdownRenderer';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

// This function tells Next.js which blog post pages to pre-generate at build time
export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Server component - runs at build time and on server
export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = params;
  
  // Fetch the post data on the server
  const post = await getPostBySlug(slug);
  
  // If post doesn't exist, show Next.js 404 page
  if (!post) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Determine what content to render
  const getContentToRender = () => {
    // If we have components with rich-text, prioritize those over post.content
    if (post.components && post.components.length > 0) {
      const hasRichTextComponents = post.components.some(
        component => component.__component === 'shared.rich-text' && component.body
      );
      
      if (hasRichTextComponents) {
        // Render components only (avoid duplication)
        return 'components';
      }
    }
    
    // If we have post.content, render that
    if (post.content && post.content.trim()) {
      return 'content';
    }
    
    // Fallback to components if available
    if (post.components && post.components.length > 0) {
      return 'components';
    }
    
    // No content available
    return 'none';
  };

  const contentType = getContentToRender();

  return (
    <div className="min-h-screen font-mono transition-colors duration-300 bg-white dark:bg-black text-black dark:text-white">
      {/* Navigation Bar */}
      <Navbar currentPage="blog" />

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Back Button */}
        <div className="mb-8">
          <Link 
            href="/blog"
            className="inline-flex items-center text-black dark:text-white hover:opacity-70 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4 text-black dark:text-white">
            {post.title}
          </h1>
          <time className="text-gray-600 dark:text-gray-400">
            {formatDate(post.publishedAt)}
          </time>
          
          {/* Cover Image */}
          {/* {post.coverImage && (
            <div className="mt-8 mb-8">
              <Image
                src={post.coverImage.url}
                alt={post.coverImage.alt}
                width={post.coverImage.width}
                height={post.coverImage.height}
                className="w-full h-auto rounded"
                priority
              />
            </div>
          )} */}
        </header>

        {/* Article Content */}
        {contentType === 'components' && (
          <MarkdownRenderer 
            content="" 
            components={post.components}
          />
        )}
        
        {contentType === 'content' && (
          <MarkdownRenderer 
            content={post.content} 
          />
        )}
        
        {contentType === 'none' && (
          <div className="text-center py-16">
            <p className="text-gray-600 dark:text-gray-400">
              No content available for this post.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}