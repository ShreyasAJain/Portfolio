import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { ProjectsSection } from '@/components/ProjectsSection'
import { AboutSkillsSection } from '@/components/AboutSkillsSection'
import { EducationAchievements } from '@/components/EducationAchievements'
import { PhotographySection } from '@/components/PhotographySection'
import { ContactFooter } from '@/components/ContactFooter'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const SECTION_IDS = [
  'top',
  'about',
  'projects',
  'skills',
  'education',
  'achievements',
  'photography',
  'contact',
]

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const [activeSection, setActiveSection] = useState('about')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  )

  // Clean theme switcher with transition-lock to prevent sluggish reflows
  const toggleTheme = useCallback(() => {
    const html = document.documentElement
    html.setAttribute('data-theme-switching', '')
    const nextDark = !html.classList.contains('dark')
    html.classList.toggle('dark', nextDark)
    setIsDark(nextDark)
    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light')
    } catch {
      // ignore storage errors
    }
    void html.offsetHeight
    requestAnimationFrame(() => {
      html.removeAttribute('data-theme-switching')
    })
  }, [])

  // Wire Lenis smooth scroll cleanly to GSAP ticker
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const updateProgress = (raw: number) =>
      setScrollProgress(Math.max(0, Math.min(1, raw)))

    if (reduced) {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        updateProgress(max > 0 ? window.scrollY / max : 0)
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    })
    lenisRef.current = lenis

    const onLenisScroll = () => {
      ScrollTrigger.update()
      const max = document.documentElement.scrollHeight - window.innerHeight
      updateProgress(max > 0 ? lenis.scroll / max : 0)
    }

    lenis.on('scroll', onLenisScroll)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.off('scroll', onLenisScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollToSection = useCallback((id: string) => {
    if (id === 'top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 0.9 })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 0.95 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  // GSAP orchestrated entrance + ScrollTrigger choreography
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 42%',
          end: 'bottom 42%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        })
      })

      if (reduced) return

      // Hero orchestrated arrival
      const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      heroTl
        .fromTo(
          '.hero-stagger',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, stagger: 0.08 }
        )
        .fromTo(
          '.hero-portrait',
          { scale: 0.93, y: 18, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.82 },
          0.14
        )

      // Subtle hero blueprint grid parallax
      gsap.to('.hero-grid', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Clean once-only section heading reveals
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })

      // Batched staggered cards (Projects, Achievements, Photography)
      ScrollTrigger.batch('.project-card, .achieve-card, .photo-tile', {
        interval: 0.08,
        batchMax: 6,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.56,
              stagger: 0.06,
              ease: 'power3.out',
              overwrite: true,
            }
          )
        },
        start: 'top 90%',
        once: true,
      })

      // Animated Education timeline spine scrubbed cleanly to scroll
      gsap.to('.edu-spine', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#education',
          start: 'top 72%',
          end: 'bottom 68%',
          scrub: true,
        },
      })
    },
    { scope: rootRef }
  )

  // Refresh ScrollTrigger once fonts finish loading
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    if (document.fonts?.ready) document.fonts.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <div ref={rootRef} className="min-h-screen bg-background text-foreground">
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        scrollProgress={scrollProgress}
        onToggleTheme={toggleTheme}
        onNavigate={scrollToSection}
      />
      <main>
        <Hero onViewWork={() => scrollToSection('projects')} />
        <AboutSkillsSection />
        <ProjectsSection />
        <EducationAchievements />
        <PhotographySection />
      </main>
      <ContactFooter />
    </div>
  )
}
