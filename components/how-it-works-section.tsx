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
    <section id="comment-ca-marche" className="py-12 scroll-mt-20 bg-[#F5F5F3] sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cards Container */}
        <div
          className="mb-12 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 md:gap-6 lg:mb-16 lg:grid-cols-3 lg:items-start"
          onMouseLeave={() => setOpenIndex(0)}
        >
          {steps.map((step, index) => {
            const isOpen = openIndex === index
            const Icon = step.icon

            return (
              <div
                key={index}
                onMouseEnter={() => setOpenIndex(index)}
                onClick={() => setOpenIndex(index)}
                className="relative flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-white sm:rounded-3xl"
                style={{
                  transition: "box-shadow 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  boxShadow: isOpen
                    ? "0 8px 30px rgba(0,0,0,0.08)"
                    : "0 2px 10px rgba(0,0,0,0.04)",
                }}
              >
                <div className="flex h-full flex-col p-5 sm:p-6 md:p-6 lg:p-8">
                  {/* Icon */}
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-black sm:mb-6 sm:h-16 sm:w-16 sm:rounded-2xl">
                    <Icon className="h-6 w-6 text-white sm:h-8 sm:w-8" />
                  </div>

                  {/* Number */}
                  <div
                    className={`mb-3 h-16 transition-all duration-500 ease-in-out sm:mb-4 sm:h-20 md:h-24 ${
                      isOpen
                        ? "text-4xl font-bold opacity-[0.12] sm:text-5xl md:text-6xl"
                        : "text-6xl font-bold opacity-[0.08] sm:text-7xl md:text-8xl"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Title */}
                  <h3
                    className={`mb-2 font-bold text-foreground transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "text-2xl sm:text-3xl md:text-3xl lg:text-4xl"
                        : "text-xl sm:text-2xl"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {/* Subtitle - visible only when open */}
                  <div
                    className={`text-base text-gray-600 transition-all duration-500 ease-in-out sm:text-lg md:text-xl ${
                      isOpen
                        ? "mb-3 opacity-100 delay-150 sm:mb-4"
                        : "mb-0 h-0 overflow-hidden opacity-0 delay-0"
                    }`}
                  >
                    {step.subtitle}
                  </div>

                  {/* Description - fade in when open */}
                  <p
                    className={`text-sm text-gray-600 transition-all duration-500 ease-in-out sm:text-base md:text-lg ${
                      isOpen
                        ? "mb-4 opacity-100 delay-[250ms] sm:mb-5 md:mb-6"
                        : "mb-0 h-0 overflow-hidden opacity-0 delay-0"
                    }`}
                  >
                    {step.description}
                  </p>

                  {/* Details List - slide in sequentially */}
                  <ul
                    className={`space-y-2 transition-all duration-500 ease-in-out sm:space-y-3 ${
                      isOpen
                        ? "opacity-100 delay-300"
                        : "h-0 overflow-hidden opacity-0 delay-0"
                    }`}
                  >
                    {step.details.map((detail, detailIndex) => (
                      <li
                        key={detailIndex}
                        className="flex items-start gap-2 sm:gap-3"
                        style={{
                          animation: isOpen
                            ? `slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${
                                300 + detailIndex * 150
                              }ms both`
                            : "none",
                        }}
                      >
                        <div className="mt-1.5 h-1 w-1 rounded-full bg-black sm:mt-2" />
                        <span className="text-sm text-gray-600 sm:text-base">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Badge - visible only when open */}
                  <div
                    className={`mt-auto transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "pt-4 opacity-100 delay-[600ms] sm:pt-5 md:pt-6"
                        : "h-0 overflow-hidden opacity-0 delay-0"
                    }`}
                  >
                    <span className="text-xs font-medium text-gray-500 sm:text-sm">
                      Étape {index + 1} / {steps.length}
                    </span>
                  </div>

                  {/* Arrow hint - visible only when closed */}
                  {!isOpen && (
                    <div className="mt-auto pt-3 sm:pt-4">
                      <div className="text-xl text-gray-400 sm:text-2xl">→</div>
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
