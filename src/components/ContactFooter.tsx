import React, { useState } from 'react'
import { Check, Copy, Github, Instagram, Linkedin, Mail, Phone, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { PROFILE } from '@/data/portfolio'

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null)

  const copy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(field)
      window.setTimeout(() => setCopied((p) => (p === field ? null : p)), 1800)
    } catch {
      // Clipboard fallback ignored
    }
  }

  return (
    <>
      <Separator className="mx-auto max-w-6xl" />

      <section id="contact" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <Card className="reveal-section overflow-hidden border-primary/18 bg-[radial-gradient(circle_at_90%_10%,color-mix(in_srgb,var(--primary)_11%,transparent),transparent_55%)]">
          <CardContent className="p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary mb-2">
                Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Get In Touch
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                Open to software development internships, embedded systems &amp; IoT collaborations, technical discussions, and creative projects.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => copy(PROFILE.email, 'email')}
                  className="btn-press inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-3.5 py-2 text-xs sm:text-sm font-medium text-foreground hover:border-primary/40 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  <span>{PROFILE.email}</span>
                  {copied === 'email' ? (
                    <span className="inline-flex items-center gap-1 text-primary font-mono text-[11px]">
                      <Check className="w-3 h-3" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3 h-3 text-muted-foreground" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copy(PROFILE.phone, 'phone')}
                  className="btn-press inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-3.5 py-2 text-xs sm:text-sm font-medium text-foreground hover:border-primary/40 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  <span>{PROFILE.phone}</span>
                  {copied === 'phone' ? (
                    <span className="inline-flex items-center gap-1 text-primary font-mono text-[11px]">
                      <Check className="w-3 h-3" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3 h-3 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <Button asChild size="lg">
                <a href={`mailto:${PROFILE.email}`}>
                  <Mail className="w-4 h-4" />
                  Email Me
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
                  View Resume
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <img
              src={PROFILE.logo}
              alt="SAJ monogram"
              className="h-7 w-7 rounded-full border border-border bg-black object-cover"
            />
            <span className="font-medium text-foreground">{PROFILE.name}</span>
            <span className="text-border">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-press inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
