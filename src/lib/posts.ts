export interface Post {
    slug: string;
    title: string;
    excerpt: string;
    content: string[];
    author: string;
    publishedAt: string;
    readingTime: string;
}

const POSTS: Post[] = [
    {
        slug: "server-components-na-pratica",
        title: "Server Components na Prática com App Router",
        excerpt: "Aprenda como utilizar Server Components na prática com o App Router do Next.js.",
        content: [
            "No App Router do Next.js, os Server Components são renderizados no servidor e enviados para o cliente como HTML. Isso significa que você pode utilizar recursos do servidor, como acesso a banco de dados, sem precisar enviar dados sensíveis para o cliente.",
            "No App Router, os componentes já são Server Components por padrão, sem precisar de extensão especial. Eles podem importar Client Components (marcados com 'use client') para adicionar interatividade onde for necessário.",
            "Além disso, os Server Components podem ser utilizados em conjunto com os Client Components, permitindo que você crie aplicações híbridas que aproveitam o melhor dos dois mundos."
        ],
        author: "EBAC",
        publishedAt: "2025-01-01",
        readingTime: "5 min"
    },
    {
        slug: "nextjs-13-como-funciona-o-app-router",
        title: "Next.js 13: Como Funciona o App Router",
        excerpt: "Descubra como o App Router do Next.js 13 muda a forma como construímos aplicações React.",
        content: [
            "O App Router do Next.js 13 é uma nova abordagem para organizar e estruturar aplicações React, oferecendo uma experiência de desenvolvimento mais intuitiva e eficiente.",
            "Com o App Router, você pode criar rotas dinâmicas, utilizar Server Components e aproveitar os benefícios do React Server Components."
        ],
        author: "EBAC",
        publishedAt: "2025-01-01",
        readingTime: "5 min"
    }
];

export async function getAllPosts(): Promise<Post[]> {
    return POSTS;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
    return POSTS.find((post) => post.slug === slug);
}
