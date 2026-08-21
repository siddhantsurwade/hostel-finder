'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  ShieldCheck,
  Star,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Snowflake,
  Users,
  CalendarCheck,
  Phone,
  Heart,
} from 'lucide-react'
import type { Listing } from '@/lib/listings'

export function PropertyCard({ listing }: { listing: Listing }) {
  const [index, setIndex] = useState(0)
  const [saved, setSaved] = useState(false)
  const total = listing.images.length

  function prev() {
    setIndex((i) => (i - 1 + total) % total)
  }
  function next() {
    setIndex((i) => (i + 1) % total)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5">
      {/* Image carousel */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {listing.images.map((src, i) => (
          <Image
            key={src}
            src={src || '/placeholder.svg'}
            alt={`${listing.name} — photo ${i + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={`object-cover transition-opacity duration-300 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Top badges */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          {listing.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-xs font-semibold text-success-foreground shadow-sm">
              <ShieldCheck className="size-3.5" />
              Verified Listing
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
              Pending review
            </span>
          )}
          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            aria-label={saved ? 'Remove from saved' : 'Save listing'}
            aria-pressed={saved}
            className="inline-flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-background"
          >
            <Heart
              className={`size-4 ${saved ? 'fill-primary text-primary' : ''}`}
            />
          </button>
        </div>

        {/* Carousel controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-1.5 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity hover:bg-background group-hover:opacity-100"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-1.5 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity hover:bg-background group-hover:opacity-100"
            >
              <ChevronRight className="size-4" />
            </button>
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
              {listing.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to photo ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-5 bg-background' : 'w-1.5 bg-background/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-foreground">
              {listing.name}
            </h3>
            <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" />
              <span className="truncate">
                {listing.area} · {listing.distanceKm} km from {listing.college}
              </span>
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-muted px-2 py-1 text-sm font-semibold text-foreground">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {listing.rating.toFixed(1)}
          </span>
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
            <Users className="size-3" />
            {listing.gender}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
            <Snowflake className="size-3" />
            {listing.roomType}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
            {listing.sharing} sharing
          </span>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          {listing.reviews} student reviews · Owner {listing.owner}
        </p>

        {/* Price + actions */}
        <div className="mt-auto">
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-xl font-bold text-foreground">
              ₹{listing.price.toLocaleString('en-IN')}
            </span>
            <span className="text-sm text-muted-foreground">/ month</span>
          </div>

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <CalendarCheck className="size-4" />
              Check Availability
            </button>
            <button
              type="button"
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Phone className="size-4" />
              Contact Owner
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
