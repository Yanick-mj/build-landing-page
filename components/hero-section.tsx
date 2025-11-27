import { Button } from "@/components/ui/button"
import Link from "next/link"

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-12 pt-32 md:pb-20 md:pt-40">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <h1 className="mb-6 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Feature web livrée en 48h chrono
            </h1>
            <p className="mb-8 text-pretty text-lg text-muted-foreground">
              Fini les semaines d'attente avec les ESN classiques. On développe votre fonctionnalité en 48h ou vous êtes
              remboursé. Prix fixe, garantie résultat.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="rounded-full bg-foreground px-6 text-background hover:bg-foreground/90">
                <Link href="#cta" className="flex items-center gap-2">
                  Get started
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild className="rounded-full border-border px-6 bg-transparent">
                <Link href="#comment-ca-marche">Contact us</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            {/* Customer list card */}
            <div className="absolute -left-4 top-0 z-10 w-64 rounded-2xl border border-border bg-card p-4 shadow-xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-medium text-foreground">Customers</span>
                <span className="text-xs text-muted-foreground">Sort by Newest</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg bg-accent/50 p-2">
                  <div className="h-8 w-8 rounded-full bg-orange-200" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Maggie Johnson</p>
                    <p className="text-xs text-muted-foreground">Oasis Organic Inc.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2">
                  <div className="h-8 w-8 rounded-full bg-pink-200" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Chris Friedkly</p>
                    <p className="text-xs text-muted-foreground">Supermarket Villanova</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2">
                  <div className="h-8 w-8 rounded-full bg-yellow-200" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Gael Harry</p>
                    <p className="text-xs text-muted-foreground">New York Finest Fruits</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics card */}
            <div className="ml-32 rounded-2xl border border-border bg-card p-4 shadow-xl">
              <div className="mb-2 text-xs text-muted-foreground">Daily Average</div>
              <div className="mb-1 flex items-baseline gap-2">
                <span className="text-2xl font-semibold text-foreground">2h 20m</span>
                <span className="text-xs text-green-600">+30m this week</span>
              </div>
              <div className="mt-4 flex items-end gap-1">
                {[40, 60, 50, 70, 85, 75, 45].map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className={`w-full rounded-sm ${i === 4 ? "bg-yellow-400" : i === 5 ? "bg-blue-400" : "bg-orange-300"}`}
                      style={{ height: `${h}px` }}
                    />
                    <span className="text-[10px] text-muted-foreground">{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-center gap-8 opacity-50 grayscale md:gap-12">
          {["NovaTech", "VitaHealth", "NaviAI", "Lumora", "NovaTech", "VitaHealth"].map((name, i) => (
            <div key={i} className="flex items-center gap-2 text-muted-foreground">
              <div className="h-6 w-6 rounded bg-muted-foreground/20" />
              <span className="text-sm font-medium">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
