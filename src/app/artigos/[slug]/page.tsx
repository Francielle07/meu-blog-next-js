import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPostBySlug(slug: string) {
  const posts = await getAllPosts("");
  return Array.isArray(posts)
    ? posts.find((post) => post.slug === slug)
    : undefined;
}

// SSG: gera as rotas estáticas no momento do build
export async function generateStaticParams() {
  const posts = await getAllPosts("");
  return Array.isArray(posts) ? posts.map((post) => ({ slug: post.slug })) : [];
}

// SEO dinâmico por artigo
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artigo não encontrado"
    };
  }

  return {
    title: `${post.title} | Blog Next.js`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt
    }
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/"
        className="text-sm font-medium text-neutral-600 hover:text-neutral-900"
      >
        ← Voltar para artigos
      </Link>

      <article className="mt-8">
        <header className="mb-8">
          <p className="text-sm text-neutral-500">
            Por {post.author} · {post.publishedAt} · {post.readingTime}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            {post.title}
          </h1>
          <p className="mt-3 text-lg text-neutral-600">{post.excerpt}</p>
        </header>

        <div className="space-y-4 leading-7 text-neutral-800">
          {post.content.map((paragraph: string, index: number) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
