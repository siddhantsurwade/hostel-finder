'use client'

import { IndianRupee, Users, Snowflake, MapPin, ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import type { ReactNode } from 'react'

export type Filters = {
  budget: string
  gender: string
  roomType: string
  distance: string
}

export const defaultFilters: Filters = {
  budget: 'any',
  gender: 'any',
  roomType: 'any',
  distance: 'any',
}

type FilterBarProps = {
  filters: Filters
  onChange: (filters: Filters) => void
}

function FilterSelect({
  icon,
  label,
  value,
  active,
  onChange,
  options,
}: {
  icon: ReactNode
  label: string
  value: string
  active: boolean
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <label
      className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
        active
          ? 'border-primary/40 bg-accent text-accent-foreground'
          : 'border-border bg-card text-foreground hover:border-primary/30 hover:bg-accent/50'
      }`}
    >
      <span className={active ? 'text-primary' : 'text-muted-foreground'}>{icon}</span>
      <span className="whitespace-nowrap">{active ? label + ':' : label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className="cursor-pointer appearance-none bg-transparent pr-4 font-semibold text-foreground outline-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 size-3.5 text-muted-foreground" />
    </label>
  )
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const hasActive =
    filters.budget !== 'any' ||
    filters.gender !== 'any' ||
    filters.roomType !== 'any' ||
    filters.distance !== 'any'

  return (
    <div className="sticky top-16 z-40 border-b border-border bg-background/90 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="hidden shrink-0 items-center gap-1.5 pr-1 text-sm font-semibold text-muted-foreground sm:inline-flex">
            <SlidersHorizontal className="size-4" />
            Filters
          </span>

          <FilterSelect
            icon={<IndianRupee className="size-4" />}
            label="Budget"
            value={filters.budget}
            active={filters.budget !== 'any'}
            onChange={(v) => onChange({ ...filters, budget: v })}
            options={[
              { value: 'any', label: 'Any budget' },
              { value: '0-6000', label: 'Under ₹6,000' },
              { value: '6000-9000', label: '₹6,000 – ₹9,000' },
              { value: '9000-12000', label: '₹9,000 – ₹12,000' },
              { value: '12000-99999', label: '₹12,000+' },
            ]}
          />

          <FilterSelect
            icon={<Users className="size-4" />}
            label="Gender"
            value={filters.gender}
            active={filters.gender !== 'any'}
            onChange={(v) => onChange({ ...filters, gender: v })}
            options={[
              { value: 'any', label: 'All hostels' },
              { value: 'Boys', label: 'Boys' },
              { value: 'Girls', label: 'Girls' },
              { value: 'Co-ed', label: 'Co-ed' },
            ]}
          />

          <FilterSelect
            icon={<Snowflake className="size-4" />}
            label="Room type"
            value={filters.roomType}
            active={filters.roomType !== 'any'}
            onChange={(v) => onChange({ ...filters, roomType: v })}
            options={[
              { value: 'any', label: 'AC & Non-AC' },
              { value: 'AC', label: 'AC' },
              { value: 'Non-AC', label: 'Non-AC' },
            ]}
          />

          <FilterSelect
            icon={<MapPin className="size-4" />}
            label="Distance"
            value={filters.distance}
            active={filters.distance !== 'any'}
            onChange={(v) => onChange({ ...filters, distance: v })}
            options={[
              { value: 'any', label: 'Any distance' },
              { value: '1', label: 'Within 1 km' },
              { value: '2', label: 'Within 2 km' },
              { value: '3', label: 'Within 3 km' },
            ]}
          />

          {hasActive && (
            <button
              type="button"
              onClick={() => onChange(defaultFilters)}
              className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
