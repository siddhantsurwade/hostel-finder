import { ShieldCheck, BadgeCheck, MessagesSquare, IndianRupee } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { HostelFinder } from '@/components/hostel-finder'

const trust = [
  {
    icon: ShieldCheck,
    title: 'Physically verified',
    desc: 'Our team visits every property and confirms photos, rooms, and amenities before it goes live.',
  },
  {
    icon: BadgeCheck,
    title: 'Owner identity checked',
    desc: 'Government ID and ownership documents are validated so you never deal with impostors.',
  },
  {
    icon: MessagesSquare,
    title: 'Real student reviews',
    desc: 'Ratings come only from verified residents — no paid or fake reviews, ever.',
  },
  {
    icon: IndianRupee,
    title: 'Transparent pricing',
    desc: 'The monthly rent you see is the rent you pay. No hidden brokerage or surprise deposits.',
  },
]

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <HostelFinder />

        {/* Trust section */}
        <section className="border-t border-border bg-accent/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground">
                Renting away from home, without the risk
              </h2>
              <p className="mt-3 text-pretty text-muted-foreground">
                Nestify exists to end rental fraud for students and young
                professionals. Here&apos;s how we keep every booking safe.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {trust.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShieldCheck className="size-4" />
            </span>
            <span className="font-semibold text-foreground">Nestify</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Nestify. Verified stays for students &
            professionals.
          </p>
        </div>
      </footer>
    </div>
  )
}
