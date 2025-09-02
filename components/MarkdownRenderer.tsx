'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';

// Import highlight.js CSS for code syntax highlighting
import 'highlight.js/styles/github-dark.css';

interface MarkdownRendererProps {
  content: string;
  components?: any[];
}

export default function MarkdownRenderer({ content, components }: MarkdownRendererProps) {
  // Custom components for ReactMarkdown
  const markdownComponents = {
    // Custom heading styles
    h1: ({ children }: any) => (
      <h1 className="text-3xl font-bold mb-6 mt-8 text-black dark:text-white">
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-2xl font-bold mb-4 mt-6 text-black dark:text-white">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-xl font-bold mb-3 mt-5 text-black dark:text-white">
        {children}
      </h3>
    ),
    // Custom paragraph styles
    p: ({ children }: any) => (
      <p className="mb-4 leading-relaxed text-gray-800 dark:text-gray-300">
        {children}
      </p>
    ),
    // Custom link styles
    a: ({ href, children }: any) => (
      <a 
        href={href}
        className="underline hover:opacity-70 transition-opacity text-black dark:text-white"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
    // Custom list styles
    ul: ({ children }: any) => (
      <ul className="mb-4 ml-6 list-disc text-gray-800 dark:text-gray-300">
        {children}
      </ul>
    ),
    ol: ({ children }: any) => (
      <ol className="mb-4 ml-6 list-decimal text-gray-800 dark:text-gray-300">
        {children}
      </ol>
    ),
    li: ({ children }: any) => (
      <li className="mb-1">{children}</li>
    ),
    // Custom blockquote styles
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-2 border-black dark:border-white pl-4 my-6 italic text-gray-600 dark:text-gray-400">
        {children}
      </blockquote>
    ),
    // Custom code styles
    code: ({ inline, children }: any) => {
      if (inline) {
        return (
          <code className="px-1 py-0.5 rounded text-sm font-mono bg-gray-100 dark:bg-gray-800 text-black dark:text-white">
            {children}
          </code>
        );
      }
      return (
        <code className="block p-4 rounded font-mono text-sm overflow-x-auto bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
          {children}
        </code>
      );
    },
    // Custom pre styles for code blocks
    pre: ({ children }: any) => (
      <pre className="mb-4 p-4 rounded overflow-x-auto bg-gray-100 dark:bg-gray-900">
        {children}
      </pre>
    ),
    // Custom table styles
    table: ({ children }: any) => (
      <div className="overflow-x-auto mb-4">
        <table className="min-w-full border-collapse border-gray-300 dark:border-gray-700">
          {children}
        </table>
      </div>
    ),
    th: ({ children }: any) => (
      <th className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-left font-bold bg-gray-50 dark:bg-gray-800 text-black dark:text-white">
        {children}
      </th>
    ),
    td: ({ children }: any) => (
      <td className="border border-gray-300 dark:border-gray-700 px-4 py-2 text-gray-800 dark:text-gray-300">
        {children}
      </td>
    ),
    // Custom image styles
    img: ({ src, alt }: any) => (
      <div className="my-6 text-center">
        <img 
          src={src} 
          alt={alt} 
          className="max-w-full h-auto mx-auto rounded"
        />
        {alt && (
          <p className="text-sm mt-2 italic text-gray-600 dark:text-gray-400">
            {alt}
          </p>
        )}
      </div>
    ),
  };

  // Helper function to convert Strapi rich text to markdown
  const convertRichTextToMarkdown = (richTextBlocks: any[]): string => {
    if (!richTextBlocks || !Array.isArray(richTextBlocks)) return '';
    
    return richTextBlocks.map(block => {
      if (block.type === 'paragraph') {
        const text = block.children?.map((child: any) => child.text || '').join('') || '';
        return text.trim() ? text : '';
      }
      return '';
    }).filter(text => text).join('\n\n');
  };

  const renderComponent = (component: any) => {
    if (!component) return null;
    
    switch (component.__component) {
      case 'shared.rich-text':
        return (
          <div key={component.id} className="mb-8">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight, rehypeRaw]}
              components={markdownComponents}
            >
              {component.body || ''}
            </ReactMarkdown>
          </div>
        );
      case 'shared.tldr':
        const tldrContent = convertRichTextToMarkdown(component.Content);
        return (
          <div key={component.id} className="mb-8 p-6 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg">
            <div className="flex items-center mb-3">
              <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                TL;DR
              </div>
            </div>
            <div className="text-blue-900 dark:text-blue-100">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight, rehypeRaw]}
                components={{
                  ...markdownComponents,
                  p: ({ children }: any) => (
                    <p className="mb-3 leading-relaxed text-blue-900 dark:text-blue-100">
                      {children}
                    </p>
                  ),
                  ul: ({ children }: any) => (
                    <ul className="mb-3 ml-6 list-disc text-blue-900 dark:text-blue-100">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }: any) => (
                    <ol className="mb-3 ml-6 list-decimal text-blue-900 dark:text-blue-100">
                      {children}
                    </ol>
                  ),
                }}
              >
                {tldrContent}
              </ReactMarkdown>
            </div>
          </div>
        );
      case 'shared.quote':
        return (
          <blockquote key={component.id} className="border-l-2 border-black dark:border-white pl-4 my-8">
            <p className="italic mb-2 text-gray-800 dark:text-gray-300">"{component.body}"</p>
            {component.title && (
              <cite className="font-bold text-black dark:text-white">— {component.title}</cite>
            )}
          </blockquote>
        );
      default:
        if (component.data) {
          return (
            <div key={component.id} className="mb-8">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight, rehypeRaw]}
                components={markdownComponents}
              >
                {component.data}
              </ReactMarkdown>
            </div>
          );
        }
        return (
          <div key={component.id} className="my-4 p-4 border border-gray-300 dark:border-gray-600 rounded">
            <p className="text-gray-600 dark:text-gray-400">
              Unknown component: {component.__component}
            </p>
          </div>
        );
    }
  };

  return (
    <article className="prose prose-lg max-w-none">
      {components && components.length > 0 ? (
        <div>
          {components.map(renderComponent)}
        </div>
      ) : (
        <div>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight, rehypeRaw]}
            components={markdownComponents}
          >
            {content}
          </ReactMarkdown>
        </div>
      )}
    </article>
  );
}