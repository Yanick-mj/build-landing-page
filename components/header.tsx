"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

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

export function Header() {
  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-full border border-border bg-card/95 px-2 py-2 shadow-lg backdrop-blur">
        <Link href="/" className="flex items-center gap-2 pl-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground">
            <span className="text-xs font-bold text-background">48</span>
          </div>
          <span className="text-sm font-semibold text-foreground">Studio Iris</span>
        </Link>
        <nav className="hidden items-center gap-1 px-4 md:flex">
          <Link
            href="#comment-ca-marche"
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            Process
          </Link>
          <Link
            href="#exemples"
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            Features
          </Link>
          <Link
            href="#tarif"
            className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            Pricing
          </Link>
        </nav>
        <Button asChild className="rounded-full bg-foreground text-background hover:bg-foreground/90">
          <Link href="#cta" className="flex items-center gap-2">
            Contact us
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </header>
  )
}
