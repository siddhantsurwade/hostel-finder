'use client'

import { Search, MapPin, ShieldCheck, Star, BadgeCheck } from 'lucide-react'
import type { FormEvent } from 'react'

type HeroSearchProps = {
  query: string
  onQueryChange: (value: string) => void
  onSearch: () => void
  resultCount: number
}

export function HeroSearch({
  query,
  onQueryChange,
  onSearch,
  resultCount,
}: HeroSearchProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSearch()
  }

  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-accent/40 to-background">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
          <span className="flex size-4 items-center justify-center rounded-full bg-success text-success-foreground">
            <ShieldCheck className="size-3" />
          </span>
          Every listing manually verified — no fraud, no fake photos
        </div>

        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Find a{' '}
          <span className="text-primary">safe, verified hostel</span> near your
          college in minutes
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Moving to a new city for studies or work? Skip the scams. Browse
          real, verified rooms with genuine student reviews and transparent
          pricing.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-lg shadow-primary/5 sm:flex-row sm:items-center sm:rounded-full"
        >
          <div className="flex flex-1 items-center gap-2 px-3">
            <MapPin className="size-5 shrink-0 text-primary" />
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              type="text"
              placeholder="Enter college name or location…"
              aria-label="Enter college name or location"
              className="h-11 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 sm:rounded-full"
          >
            <Search className="size-4" />
            Search rooms
          </button>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck className="size-4 text-success" />
            {resultCount}+ verified listings
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            4.7 average student rating
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-primary" />
            Owner identity checked
          </span>
        </div>
      </div>
    </section>
  )
}
