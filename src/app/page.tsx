import VaultBrowser from './components/VaultBrowser'
import { vaultEntries } from '@/lib/vault'

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
      <header className="mb-12 sm:mb-16">
        <p className="text-xs uppercase tracking-[0.2em] text-white/40">
          DevLearnVault
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold text-white/90">
          A quiet place for what you&rsquo;re learning.
        </h1>
        <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-white/50">
          Every topic you ask about becomes a page in this vault. Search,
          star, and revisit.
        </p>
      </header>
      <VaultBrowser entries={vaultEntries} />
    </main>
  )
}
