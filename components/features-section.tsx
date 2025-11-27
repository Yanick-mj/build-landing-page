"use client"

import { useState } from "react"

function MonitorIcon({ className }: { className?: string }) {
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
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  )
}

function BarChartIcon({ className }: { className?: string }) {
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
      <line x1="12" x2="12" y1="20" y2="10" />
      <line x1="18" x2="18" y1="20" y2="4" />
      <line x1="6" x2="6" y1="20" y2="16" />
    </svg>
  )
}

function ZapIcon({ className }: { className?: string }) {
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
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </svg>
  )
}

function UsersIcon({ className }: { className?: string }) {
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

const tabs = [
  { id: "client", label: "Client portal", icon: MonitorIcon },
  { id: "kpi", label: "KPI tracking", icon: BarChartIcon },
  { id: "auto", label: "Auto tasks", icon: ZapIcon },
  { id: "team", label: "Team control", icon: UsersIcon },
]

const content = {
  client: {
    title: "Centralized access for teams and clients",
    description:
      "Securely share progress, files, feedback, and timelines with stakeholders. Keep everyone on the same page without switching platforms.",
  },
  kpi: {
    title: "Measure what matters most",
    description:
      "Monitor your team's goals and key business metrics in real time. Custom dashboards make insights easy to access and act on.",
  },
  auto: {
    title: "Automate repetitive tasks",
    description:
      "Save time with built-in automations that handle reminders, approvals, and task assignments — so your team can focus on high-impact work.",
  },
  team: {
    title: "Built for growing teams",
    description:
      "Easily onboard new members, assign roles, and manage access. Keep your organization structured and scalable from day one.",
  },
}

export function FeaturesSection() {
  const [activeTab, setActiveTab] = useState("client")

  return (
    <section id="exemples" className="py-20 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-semibold text-foreground md:text-4xl">Built for high performance</h2>
          <p className="text-lg text-muted-foreground">
            On vous donne tout ce qu'il faut pour rester aligné, suivre les performances et scaler avec confiance.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {tabs.map((tab) => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                    activeTab === tab.id
                      ? "border border-border bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Content area */}
          <div className="overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <span className="mb-2 inline-block text-sm font-medium text-muted-foreground">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </span>
                <h3 className="mb-4 text-2xl font-semibold text-foreground md:text-3xl">
                  {content[activeTab as keyof typeof content].title}
                </h3>
                <p className="text-muted-foreground">{content[activeTab as keyof typeof content].description}</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-yellow-50 p-6">
                <div className="aspect-video rounded-xl bg-card shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
