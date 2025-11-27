const testimonials = [
  {
    quote:
      "Studio Iris nous a aidé à streamliner nos opérations et à scaler plus vite qu'on ne l'imaginait. Leur mix stratégie et exécution est inégalé.",
    author: "Talia Smith",
    role: "Head of Product at Forma",
  },
  {
    quote:
      "Travailler avec Studio Iris, c'est comme avoir une extension de notre équipe. Ils ont compris nos challenges et livré des résultats mesurables.",
    author: "Jordan Johnson",
    role: "COO at Metricon",
  },
  {
    quote:
      "Dès le premier meeting, Studio Iris a apporté clarté et momentum à notre stratégie. On a vu une amélioration majeure en performance.",
    author: "Samuel Torres",
    role: "Founder at Bloomtech",
  },
]

export function TestimonialsSection() {
  return (
    <section className="overflow-hidden py-20">
      <div className="container mx-auto px-4">
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {[...testimonials, ...testimonials].map((testimonial, i) => (
            <div key={i} className="min-w-[350px] flex-shrink-0 rounded-2xl border border-border bg-card p-6">
              <p className="mb-6 text-foreground">{testimonial.quote}</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-muted" />
                <div>
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
