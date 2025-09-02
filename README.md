# Next.js Blog with Strapi CMS

A modern, full-stack blog website built with Next.js, TypeScript, and Strapi CMS, featuring Incremental Static Regeneration (ISR) for optimal performance.

## Features

- **Next.js with TypeScript** - Modern React framework with type safety
- **Strapi CMS Integration** - Headless CMS for easy content management
- **Incremental Static Regeneration (ISR)** - Automatic content updates with optimal performance
- **SEO Optimized** - Dynamic meta tags and OpenGraph support
- **Responsive Design** - Mobile-first design with Tailwind CSS
- **Image Optimization** - Next.js Image component with Strapi integration

## Setup Instructions

### 1. Environment Configuration

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337/api
```

### 2. Strapi CMS Setup

You'll need to set up a Strapi instance with a "Post" collection type containing these fields:

- `title` (Text)
- `slug` (UID, target field: title)
- `content` (Rich Text or Markdown)
- `cover` (Media - Single)
- `publishedAt` (DateTime - automatically managed)

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

## Project Structure

```
├── pages/
│   └── blog/
│       ├── index.tsx          # Blog list page
│       └── [slug].tsx         # Individual blog post page
├── types/
│   └── strapi.ts              # TypeScript types for Strapi data
├── lib/
│   └── strapi.ts              # API functions for Strapi integration
├── app/
│   ├── layout.tsx             # Root layout with SEO
│   └── page.tsx               # Homepage
└── .env.local                 # Environment variables
```

## ISR Implementation

The blog uses ISR with:
- **60-second revalidation** for automatic content updates
- **getStaticPaths** with `fallback: 'blocking'` for new posts
- **getStaticProps** with revalidation for existing posts

## API Integration

The Strapi integration includes:
- Type-safe API calls with TypeScript
- Image URL transformation for Next.js Image component
- Error handling and fallbacks
- Automatic data transformation from Strapi format

## SEO Features

- Dynamic meta tags for each blog post
- OpenGraph and Twitter Card support
- Semantic HTML structure
- Image optimization with proper alt text

## Styling

- **Tailwind CSS** for utility-first styling
- **Responsive design** with mobile-first approach
- **Modern design system** with consistent spacing and typography
- **Hover effects and animations** for enhanced UX

## Deployment

This project is configured for static export and can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- Any static hosting service

Make sure to update the `NEXT_PUBLIC_STRAPI_API_URL` environment variable for production.