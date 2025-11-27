import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Studio Iris | Feature Web Livrée en 48h - Prix Fixe, Garantie Résultat",
  description:
    "Fini les semaines d'attente avec les ESN classiques. On développe votre fonctionnalité web en 48h chrono ou vous êtes remboursé. Prix fixe à 3000€ HT.",
  keywords: ["développement web", "feature", "48h", "rapide", "Next.js", "React", "agence web"],
  generator: "v0.app",
  openGraph: {
    title: "Studio Iris | Feature Web Livrée en 48h",
    description: "On développe votre fonctionnalité web en 48h chrono ou vous êtes remboursé.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
