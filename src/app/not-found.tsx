import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h1 className="text-2xl font-bold">Artigo não encontrado</h1>
      <p className="mt-2 text-neutral-600">
        O conteúdo que você procurou não existe ou foi removido.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-700"
      >
        Voltar ao início
      </Link>
    </main>
  );
}
