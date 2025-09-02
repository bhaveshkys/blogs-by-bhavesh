export interface StrapiImage {
  id: number;
  attributes: {
    name: string;
    alternativeText?: string;
    caption?: string;
    width: number;
    height: number;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
    url: string;
  };
}

export interface StrapiComponent {
  __component: string;
  id: number;
  data?: any; // Changed to any to allow different data structures in derived interfaces
}

export interface StrapiSliderComponent extends StrapiComponent {
  __component: 'shared.slider';
}

export interface StrapiTextComponent extends StrapiComponent {
  __component: string;
  data: string; // Now compatible with the parent interface
}

export interface StrapiPost {
  id: number;
  attributes: {
    title: string;
    slug: string;
    content: string;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
    cover: {
      data: StrapiImage;
    };
    components?: StrapiComponent[];
  };
}

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  publishedAt: string;
  coverImage: {
    url: string;
    alt: string;
    width: number;
    height: number;
  } | null;
  components?: any[];
}