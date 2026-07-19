import Link from 'next/link'

export default function VaultLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-white/40 transition hover:text-white/70"
      >
        <span aria-hidden>←</span> Vault
      </Link>
      <article className="vault-prose mt-8">{children}</article>
    </main>
  )
}
