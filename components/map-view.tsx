'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Navigation, ShieldCheck, Star, MapPin } from 'lucide-react'
import type { Listing } from '@/lib/listings'

export function MapView({ listings }: { listings: Listing[] }) {
  const [activeId, setActiveId] = useState<string | null>(
    listings[0]?.id ?? null,
  )
  const active = listings.find((l) => l.id === activeId) ?? null

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
      {/* Map canvas */}
      <div className="relative h-[420px] overflow-hidden rounded-2xl border border-border bg-accent/30 sm:h-[560px]">
        {/* road / grid pattern */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, color-mix(in oklch, var(--border) 60%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--border) 60%, transparent) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div
          aria-hidden
          className="absolute left-0 top-1/3 h-3 w-full -rotate-6 bg-muted"
        />
        <div
          aria-hidden
          className="absolute left-1/2 top-0 h-full w-3 rotate-3 bg-muted"
        />

        {/* College marker */}
        <div className="absolute left-[48%] top-[46%] flex flex-col items-center">
          <span className="rounded-md bg-foreground px-2 py-0.5 text-[10px] font-semibold text-background shadow">
            Your College
          </span>
          <span className="mt-1 size-3 rounded-full border-2 border-background bg-foreground shadow" />
        </div>

        {/* Pins */}
        {listings.map((l) => {
          const isActive = l.id === activeId
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setActiveId(l.id)}
              style={{ left: `${l.mapX}%`, top: `${l.mapY}%` }}
              className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 py-1 text-xs font-bold shadow-md transition-all ${
                isActive
                  ? 'z-20 scale-110 bg-primary text-primary-foreground ring-2 ring-primary/30'
                  : 'bg-card text-foreground hover:bg-accent'
              }`}
              aria-label={`${l.name}, ₹${l.price} per month`}
            >
              ₹{(l.price / 1000).toFixed(1)}k
            </button>
          )
        })}

        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
          <Navigation className="size-3.5 text-primary" />
          Live GPS view · tap a pin to preview
        </div>
      </div>

      {/* Detail panel */}
      <div className="rounded-2xl border border-border bg-card p-4">
        {active ? (
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
              <Image
                src={active.images[0] || '/placeholder.svg'}
                alt={active.name}
                fill
                sizes="360px"
                className="object-cover"
              />
              {active.verified && (
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground shadow-sm">
                  <ShieldCheck className="size-3.5" />
                  Verified
                </span>
              )}
            </div>
            <h3 className="mt-3 text-lg font-semibold text-foreground">
              {active.name}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" />
              {active.area} · {active.distanceKm} km away
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {active.rating.toFixed(1)}
                <span className="font-normal text-muted-foreground">
                  ({active.reviews})
                </span>
              </span>
              <span className="text-lg font-bold text-foreground">
                ₹{active.price.toLocaleString('en-IN')}
                <span className="text-sm font-normal text-muted-foreground">
                  /mo
                </span>
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                {active.gender}
              </span>
              <span className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                {active.roomType}
              </span>
              <span className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                {active.sharing} sharing
              </span>
            </div>
            <button
              type="button"
              className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Check Availability
            </button>
          </div>
        ) : (
          <p className="p-6 text-center text-sm text-muted-foreground">
            No listings to show on the map.
          </p>
        )}
      </div>
    </div>
  )
}
