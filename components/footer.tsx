import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground">
              <span className="text-xs font-bold text-background">48</span>
            </div>
            <span className="text-sm font-semibold text-foreground">Studio Iris</span>
          </Link>
          <p className="text-sm text-muted-foreground">© 2025 Studio Iris. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
