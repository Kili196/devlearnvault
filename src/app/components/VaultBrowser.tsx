'use client'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import type { VaultEntry } from '@/lib/vault'

type Filter = 'all' | 'favorites'
const FAVS_KEY = 'devlearnvault:favorites'

export default function VaultBrowser({ entries }: { entries: VaultEntry[] }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAVS_KEY)
      if (raw) setFavorites(new Set(JSON.parse(raw)))
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem(FAVS_KEY, JSON.stringify([...favorites]))
  }, [favorites, hydrated])

  const toggleFavorite = (slug: string) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(slug)) next.delete(slug)
      else next.add(slug)
      return next
    })
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const matched = entries.filter((e) => {
      if (filter === 'favorites' && !favorites.has(e.slug)) return false
      if (!q) return true
      return (
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
    return matched.sort((a, b) => {
      const af = favorites.has(a.slug) ? 1 : 0
      const bf = favorites.has(b.slug) ? 1 : 0
      if (af !== bf) return bf - af
      return b.addedAt.localeCompare(a.addedAt)
    })
  }, [entries, query, filter, favorites])

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div className="relative flex-1 sm:max-w-md">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, tags…"
            className="w-full rounded-lg border border-white/10 bg-white/[0.03] pl-9 pr-3 py-2 text-sm text-white/90 placeholder:text-white/30 outline-none transition focus:border-white/25 focus:bg-white/[0.05]"
          />
        </div>
        <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-1 text-sm self-start">
          <FilterButton active={filter === 'all'} onClick={() => setFilter('all')}>
            All
          </FilterButton>
          <FilterButton
            active={filter === 'favorites'}
            onClick={() => setFilter('favorites')}
          >
            <Star filled={filter === 'favorites'} /> Favorites
          </FilterButton>
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState hasEntries={entries.length > 0} filter={filter} query={query} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((entry) => (
            <li key={entry.slug}>
              <Card
                entry={entry}
                favorited={favorites.has(entry.slug)}
                onToggle={() => toggleFavorite(entry.slug)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
        active
          ? 'bg-white/10 text-white'
          : 'text-white/50 hover:text-white/80'
      }`}
    >
      {children}
    </button>
  )
}

function Card({
  entry,
  favorited,
  onToggle,
}: {
  entry: VaultEntry
  favorited: boolean
  onToggle: () => void
}) {
  return (
    <div className="group relative h-full rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/20 hover:bg-white/[0.04]">
      <button
        onClick={onToggle}
        aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
        className={`absolute right-3 top-3 rounded-md p-1.5 transition ${
          favorited
            ? 'text-amber-300'
            : 'text-white/25 hover:text-white/60'
        }`}
      >
        <Star filled={favorited} />
      </button>
      <Link href={`/vault/${entry.slug}`} className="block pr-8">
        <h3 className="text-base font-medium text-white/90 group-hover:text-white">
          {entry.title}
        </h3>
        {entry.description && (
          <p className="mt-2 text-sm leading-relaxed text-white/50 line-clamp-3">
            {entry.description}
          </p>
        )}
        {entry.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/50"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </Link>
    </div>
  )
}

function EmptyState({
  hasEntries,
  filter,
  query,
}: {
  hasEntries: boolean
  filter: Filter
  query: string
}) {
  if (!hasEntries) {
    return (
      <div className="rounded-xl border border-dashed border-white/10 px-6 py-16 text-center">
        <p className="text-white/60">Your vault is empty.</p>
        <p className="mt-2 text-sm text-white/40">
          Ask Claude to add a new learning page, and it will show up here.
        </p>
      </div>
    )
  }
  if (filter === 'favorites') {
    return (
      <div className="rounded-xl border border-dashed border-white/10 px-6 py-16 text-center">
        <p className="text-white/60">No favorites yet.</p>
        <p className="mt-2 text-sm text-white/40">
          Star any page to pin it to the top.
        </p>
      </div>
    )
  }
  return (
    <div className="rounded-xl border border-dashed border-white/10 px-6 py-16 text-center">
      <p className="text-white/60">
        No matches for &ldquo;{query}&rdquo;.
      </p>
    </div>
  )
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinejoin="round"
    >
      <path d="M12 3.5l2.75 5.57 6.15.9-4.45 4.34 1.05 6.12L12 17.55l-5.5 2.88 1.05-6.12L3.1 9.97l6.15-.9L12 3.5z" />
    </svg>
  )
}
