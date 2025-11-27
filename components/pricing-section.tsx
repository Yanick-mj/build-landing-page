import { Button } from "@/components/ui/button"
import Link from "next/link"

function CheckIcon({ className }: { className?: string }) {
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
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

const plans = [
  {
    name: "Starter",
    subtitle: "For early-stage teams",
    price: "1 500€",
    period: "HT",
    description: "Idéal pour une feature simple et rapide.",
    features: [
      "Feature simple en 48h",
      "Code testé et documenté",
      "Support email 7 jours",
      "1 révision incluse",
      "Déploiement basique",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    subtitle: "Most popular",
    price: "3 000€",
    period: "HT",
    description: "Parfait pour les équipes qui ont besoin de puissance et d'accompagnement.",
    features: [
      "Feature complète en 48h",
      "Code testé et documenté",
      "Support prioritaire 7 jours",
      "Révisions illimitées",
      "Formation à l'utilisation",
      "Déploiement sur votre env",
    ],
    highlighted: true,
  },
  {
    name: "Scale",
    subtitle: "For fast-scaling startups",
    price: "5 000€",
    period: "HT",
    description: "Pour les startups qui ont besoin d'insights profonds et d'un vrai partenariat.",
    features: [
      "Feature complexe en 48h",
      "Architecture sur mesure",
      "Manager dédié",
      "Révisions illimitées",
      "Formation équipe complète",
      "Maintenance 30 jours",
    ],
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section id="tarif" className="py-20 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-semibold text-foreground md:text-4xl">Flexible pricing</h2>
          {/* Badges */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
            {plans.map((plan) => (
              <span
                key={plan.name}
                className={`rounded-full px-4 py-1.5 text-sm ${
                  plan.highlighted ? "bg-foreground text-background" : "border border-border text-muted-foreground"
                }`}
              >
                {plan.name} Plan
                {plan.highlighted && <span className="ml-2 text-xs opacity-75">Most popular</span>}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-3xl border p-6 ${
                plan.highlighted ? "border-foreground bg-card shadow-xl" : "border-border bg-card"
              }`}
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">/ {plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <Button
                asChild
                className={`mb-6 rounded-full ${
                  plan.highlighted
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "border border-border bg-transparent text-foreground hover:bg-secondary"
                }`}
              >
                <Link href="#cta">Schedule a demo</Link>
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
