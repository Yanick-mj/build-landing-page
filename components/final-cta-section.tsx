"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

export function FinalCtaSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

  return (
    <section id="cta" className="py-20 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-semibold text-foreground md:text-4xl">Start your journey</h2>
            <p className="text-muted-foreground">Let's start building something great together.</p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8">
            <form className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-muted-foreground">Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="rounded-xl border-border bg-background"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-muted-foreground">Email*</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="rounded-xl border-border bg-background"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-muted-foreground">Message*</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="min-h-[120px] rounded-xl border-border bg-background"
                  placeholder="Tell us about your project..."
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full rounded-full bg-foreground text-background hover:bg-foreground/90"
              >
                Send message
              </Button>
            </form>

            <div className="mt-6 flex flex-col items-center gap-2 border-t border-border pt-6 text-sm text-muted-foreground">
              <span>hello@studioiris.fr</span>
              <span>+33 1 23 45 67 89</span>
            </div>
          </div>

          {/* Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-medium text-foreground">4.9/5</span>
              <span>Rated</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Over</span>
              <span className="font-medium text-foreground">9.2K</span>
              <span>Customers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
