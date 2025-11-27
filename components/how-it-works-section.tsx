"use client"

import { useState } from "react"
import { Calendar, Code, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Step {
  number: string
  title: string
  subtitle: string
  description: string
  details: string[]
  icon: React.ComponentType<{ className?: string }>
}

export function HowItWorksSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const steps: Step[] = [
    {
      number: "01",
      title: "Brief",
      subtitle: "30 minutes",
      description:
        "Appel rapide de 30 min pour comprendre votre besoin. On définit le scope ensemble et on valide la faisabilité.",
      details: [
        "Définition du scope fonctionnel",
        "Validation technique et faisabilité",
        "Prix fixe confirmé immédiatement",
      ],
      icon: Calendar,
    },
    {
      number: "02",
      title: "Build",
      subtitle: "48 heures",
      description:
        "On développe votre feature en 48h. Code propre, testé, documenté. Vous suivez l'avancement en temps réel.",
      details: [
        "Code propre et documenté",
        "Tests unitaires inclus",
        "Updates quotidiennes par Slack",
      ],
      icon: Code,
    },
    {
      number: "03",
      title: "Livraison",
      subtitle: "Immédiat",
      description:
        "Déploiement sur votre environnement. Formation incluse si besoin. Support 7 jours après livraison.",
      details: [
        "Déploiement sur votre environnement",
        "Session de formation si besoin",
        "Support technique 7 jours inclus",
      ],
      icon: Rocket,
    },
  ]

  return (
    <section id="comment-ca-marche" className="py-20 scroll-mt-20 bg-[#F5F5F3]">
      <div className="container mx-auto px-4">
        {/* Cards Container */}
        <div
          className="mb-16 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-start"
          onMouseLeave={() => setOpenIndex(0)}
        >
          {steps.map((step, index) => {
            const isOpen = openIndex === index
            const Icon = step.icon

            return (
              <div
                key={index}
                onMouseEnter={() => setOpenIndex(index)}
                className="relative flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-white"
                style={{
                  transition: "box-shadow 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  boxShadow: isOpen
                    ? "0 8px 30px rgba(0,0,0,0.08)"
                    : "0 2px 10px rgba(0,0,0,0.04)",
                }}
              >
                <div className="flex h-full flex-col p-6 lg:p-8">
                  {/* Icon */}
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-black">
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  {/* Number */}
                  <div
                    className={`mb-4 h-24 transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "text-6xl font-bold opacity-[0.12]"
                        : "text-8xl font-bold opacity-[0.08]"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Title */}
                  <h3
                    className={`mb-2 font-bold text-foreground transition-all duration-500 ease-in-out ${
                      isOpen ? "text-3xl lg:text-4xl" : "text-2xl"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {/* Subtitle - visible only when open */}
                  <div
                    className={`text-xl text-gray-600 transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "mb-4 opacity-100 delay-150"
                        : "mb-0 h-0 overflow-hidden opacity-0 delay-0"
                    }`}
                  >
                    {step.subtitle}
                  </div>

                  {/* Description - fade in when open */}
                  <p
                    className={`text-lg text-gray-600 transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "mb-6 opacity-100 delay-[250ms]"
                        : "mb-0 h-0 overflow-hidden opacity-0 delay-0"
                    }`}
                  >
                    {step.description}
                  </p>

                  {/* Details List - slide in sequentially */}
                  <ul
                    className={`space-y-3 transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "opacity-100 delay-300"
                        : "h-0 overflow-hidden opacity-0 delay-0"
                    }`}
                  >
                    {step.details.map((detail, detailIndex) => (
                      <li
                        key={detailIndex}
                        className="flex items-start gap-3"
                        style={{
                          animation: isOpen
                            ? `slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${
                                300 + detailIndex * 150
                              }ms both`
                            : "none",
                        }}
                      >
                        <div className="mt-2 h-1 w-1 rounded-full bg-black" />
                        <span className="text-base text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Badge - visible only when open */}
                  <div
                    className={`mt-auto transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "pt-6 opacity-100 delay-[600ms]"
                        : "h-0 overflow-hidden opacity-0 delay-0"
                    }`}
                  >
                    <span className="text-sm font-medium text-gray-500">
                      Étape {index + 1} / {steps.length}
                    </span>
                  </div>

                  {/* Arrow hint - visible only when closed */}
                  {!isOpen && (
                    <div className="mt-auto pt-4">
                      <div className="text-2xl text-gray-400">→</div>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Buttons */}

      </div>
    </section>
  )
}
