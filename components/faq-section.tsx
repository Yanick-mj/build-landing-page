import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const faqs = [
  {
    question: "Comment pouvez-vous livrer en 48h seulement ?",
    answer:
      "On se concentre sur une seule feature à la fois, avec un dev senior dédié. Pas de réunions inutiles, pas de process bureaucratiques. On code, on livre.",
  },
  {
    question: "Que se passe-t-il si vous ne livrez pas en 48h ?",
    answer:
      "Simple : vous êtes remboursé intégralement. C'est notre garantie. En 2 ans, on n'a jamais eu à rembourser un client.",
  },
  {
    question: "La qualité n'est-elle pas sacrifiée pour la vitesse ?",
    answer:
      "Au contraire. Nos devs sont seniors avec 10+ ans d'expérience. Le code est testé, documenté et suit les best practices. On livre vite ET bien.",
  },
  {
    question: "Comment définit-on le scope d'une 'feature simple' ?",
    answer:
      "Lors du brief de 30 min, on définit ensemble ce qui est faisable en 48h. Si votre besoin est plus complexe, on peut découper en plusieurs features ou proposer un devis sur mesure.",
  },
  {
    question: "Quelles technologies utilisez-vous ?",
    answer:
      "On travaille principalement avec Next.js, React, TypeScript, Node.js, et les principales bases de données (PostgreSQL, MongoDB). On s'adapte aussi à votre stack existante.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 flex flex-col text-center justify-between gap-4 md:flex-row">
            <h2 className="text-3xl font-semibold text-foreground md:text-4xl text-align-center">Your questions, answered</h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-border bg-card px-6">
                <AccordionTrigger className="py-5 text-left font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
