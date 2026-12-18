import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog Next.js | Artigos sobre desenvolvimento web",
  description:
    "Artigos práticos sobre Next.js App Router, Server Components, SEO e performance."
};

export default async function HomePage() {
  const posts = await getAllPosts("posts");

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Blog Next.js</h1>
        <p className="mt-2 text-neutral-600">
          Artigos renderizados no servidor com SEO dinâmico.
        </p>
      </header>

      <section className="space-y-6">
        {(Array.isArray(posts) ? posts : []).map((post) => (
          <article
            key={post.slug}
            className="rounded-xl border border-neutral-200 p-6 transition hover:border-neutral-400"
          >
            <p className="text-sm text-neutral-500">
              {post.publishedAt} · {post.readingTime} de leitura
            </p>
            <h2 className="mt-2 text-xl font-semibold">
              <Link
                href={`/artigos/${post.slug}`}
                className="hover:underline"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-neutral-600">{post.excerpt}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
