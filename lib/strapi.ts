import { StrapiPost, StrapiResponse, BlogPost } from '@/types/strapi';

const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api';

export async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const url = `${STRAPI_API_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching from Strapi:', error);
    throw error;
  }
}

export function transformStrapiPost(strapiPost: any): BlogPost {
  // Handle the new flat structure (no attributes wrapper)
  const { id, title, slug, content, description, publishedAt, cover, blocks } = strapiPost;

  let coverImage = null;
  if (cover) {
    // Cover is now directly accessible without data wrapper
    coverImage = {
      url: cover.url,
      alt: cover.alternativeText || title,
      width: cover.width,
      height: cover.height,
    };
  }

  // Extract content from blocks if available
  let extractedContent = content || description || '';
  let components: any[] = [];
  
  if (blocks && Array.isArray(blocks)) {
    components = blocks;
    
    // Extract text content from rich-text components for the main content field
    const richTextBlocks = blocks.filter(block => block.__component === 'shared.rich-text');
    if (richTextBlocks.length > 0 && !content) {
      // Combine all rich-text content if no main content exists
      extractedContent = richTextBlocks
        .map(block => block.body || '')
        .join('\n\n');
    }
  }

  return {
    id,
    title,
    slug,
    content: extractedContent,
    publishedAt,
    coverImage,
    components: components,
  };
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const response: StrapiResponse<StrapiPost[]> = await fetchAPI(
    '/articles?populate=cover&sort=publishedAt:desc',
    {
      next: { revalidate: 60 }, // ISR: Revalidate every 60 seconds
    }
  );
  console.log('✅ Fetched', response.data.length, 'posts from Strapi');
  return response.data.map(transformStrapiPost);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const response: StrapiResponse<any[]> = await fetchAPI(
    `/articles?filters[slug][$eq]=${slug}&populate=*`,
    {
      next: { revalidate: 60 }, // ISR: Revalidate every 60 seconds
    }
  );

  if (response.data.length === 0) {
    return null;
  }

  console.log('✅ Fetched post from Strapi:', slug);
  return transformStrapiPost(response.data[0]);
}

export async function getAllPostSlugs(): Promise<string[]> {
  const response: StrapiResponse<any[]> = await fetchAPI('/articles?fields=slug');
  console.log('✅ Fetched', response.data.length, 'slugs from Strapi');
  return response.data.map(post => post.slug);
}

export async function getRecentPosts(limit: number = 5): Promise<BlogPost[]> {
  const response: StrapiResponse<StrapiPost[]> = await fetchAPI(
    `/articles?populate=cover&sort=publishedAt:desc&pagination[limit]=${limit}`,
    {
      next: { revalidate: 60 }, // ISR: Revalidate every 60 seconds
    }
  );
  console.log('✅ Fetched', response.data.length, 'recent posts from Strapi');
  return response.data.map(transformStrapiPost);
}