'use client'

import { useMemo, useState } from 'react'
import { LayoutGrid, Map, SearchX } from 'lucide-react'
import { listings as allListings } from '@/lib/listings'
import { HeroSearch } from '@/components/hero-search'
import { FilterBar, defaultFilters, type Filters } from '@/components/filter-bar'
import { PropertyCard } from '@/components/property-card'
import { MapView } from '@/components/map-view'

type View = 'grid' | 'map'

export function HostelFinder() {
  const [query, setQuery] = useState('')
  const [appliedQuery, setAppliedQuery] = useState('')
  const [filters, setFilters] = useState<Filters>(defaultFilters)
  const [view, setView] = useState<View>('grid')

  const results = useMemo(() => {
    return allListings.filter((l) => {
      // text search on college / area / name
      const q = appliedQuery.trim().toLowerCase()
      if (q) {
        const haystack = `${l.name} ${l.area} ${l.college}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }

      // budget
      if (filters.budget !== 'any') {
        const [min, max] = filters.budget.split('-').map(Number)
        if (l.price < min || l.price > max) return false
      }

      // gender
      if (filters.gender !== 'any' && l.gender !== filters.gender) return false

      // room type
      if (filters.roomType !== 'any' && l.roomType !== filters.roomType)
        return false

      // distance
      if (filters.distance !== 'any' && l.distanceKm > Number(filters.distance))
        return false

      return true
    })
  }, [appliedQuery, filters])

  return (
    <>
      <HeroSearch
        query={query}
        onQueryChange={setQuery}
        onSearch={() => setAppliedQuery(query)}
        resultCount={allListings.length}
      />

      <FilterBar filters={filters} onChange={setFilters} />

      <section id="listings" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Listing header + view toggle */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {results.length} verified {results.length === 1 ? 'stay' : 'stays'}
              {appliedQuery ? ` near "${appliedQuery}"` : ' available'}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Prices shown are per month · all owners identity-verified
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Switch listing view"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'grid'}
              onClick={() => setView('grid')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                view === 'grid'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutGrid className="size-4" />
              Grid View
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'map'}
              onClick={() => setView('map')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                view === 'map'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Map className="size-4" />
              Live Map / GPS
            </button>
          </div>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card py-20 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <SearchX className="size-6" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-foreground">
              No hostels match your filters
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Try widening your budget or distance, or clear the filters to see
              all verified listings.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilters(defaultFilters)
                setAppliedQuery('')
                setQuery('')
              }}
              className="mt-5 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Reset search
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((listing) => (
              <PropertyCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <MapView listings={results} />
        )}
      </section>
    </>
  )
}
