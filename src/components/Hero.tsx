import React from 'react'
import { ArrowDownRight, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PROFILE } from '@/data/portfolio'

interface HeroProps {
  onViewWork: () => void
}

export const Hero: React.FC<HeroProps> = ({ onViewWork }) => {
  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-border/70 bg-background"
    >
      {/* Subtle blueprint dot grid backdrop */}
      <div
        className="hero-grid blueprint-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_42%,black_30%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left intro */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <div className="hero-stagger mb-5 flex justify-center lg:justify-start">
              <Badge variant="accent" className="py-1 px-3 font-mono text-[11px] tracking-wide">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                SIT Tumakuru · B.E. E&amp;TC · CGPA 8.61
              </Badge>
            </div>

            <h1 className="hero-stagger text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-foreground">
              Hi, I&apos;m <span className="text-primary">{PROFILE.name}</span>
            </h1>

            <p className="hero-stagger mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground max-w-[56ch] mx-auto lg:mx-0">
              {PROFILE.tagline}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Button size="lg" onClick={onViewWork}>
                View My Work
                <ArrowDownRight className="w-4 h-4" />
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
                  <FileText className="w-4 h-4" />
                  View Resume
                </a>
              </Button>
            </div>

            <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {PROFILE.location}
              </span>
              <span className="hidden sm:inline text-border">|</span>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Shreyas"
                  className="btn-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right crisp profile portrait */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="hero-portrait relative w-56 sm:w-68 lg:w-76 aspect-square">
              <div
                className="absolute -inset-3 rounded-[2rem] border border-primary/20 bg-accent/40 -rotate-3"
                aria-hidden="true"
              />
              <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border-2 border-card bg-muted shadow-xl ring-1 ring-border">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
