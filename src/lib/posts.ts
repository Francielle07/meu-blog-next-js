import slugify from "slugify";
import artigos from "@/data/artigos.json";

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  publishedAt: string;
  readingTime: string;
}

const POSTS: Post[] = artigos.map((artigo) => ({
  ...artigo,
  slug: slugify(artigo.title, {
    lower: true,
    strict: true,
    locale: "pt"
  })
}));

export async function getAllPosts(): Promise<Post[]> {
  return POSTS;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return POSTS.find((post) => post.slug === slug);
}
