import React, { useState } from 'react'
import { FileText, Menu, Moon, Sun, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PROFILE } from '@/data/portfolio'
import { cn } from '@/lib/utils'

interface NavbarProps {
  activeSection: string
  isDark: boolean
  scrollProgress: number
  onToggleTheme: () => void
  onNavigate: (id: string) => void
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'photography', label: 'Photography' },
  { id: 'contact', label: 'Contact' },
]

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isDark,
  scrollProgress,
  onToggleTheme,
  onNavigate,
}) => {
  const [open, setOpen] = useState(false)

  const go = (id: string) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/82 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Monogram Logo */}
        <button
          type="button"
          onClick={() => go('top')}
          className="btn-press flex items-center gap-2.5 text-left cursor-pointer shrink-0"
          aria-label="Scroll to top"
        >
          <img
            src={PROFILE.logo}
            alt="SAJ logo"
            className="h-9 w-9 rounded-full object-cover border border-border bg-black"
          />
          <span className="font-display text-sm font-semibold tracking-tight text-foreground hidden sm:inline">
            {PROFILE.shortName}
          </span>
        </button>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={cn(
                  'btn-press rounded-lg px-3 py-1.5 text-[13px] font-medium cursor-pointer transition-colors',
                  active
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <a href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Hairline scroll progress bar */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-primary origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile menu dropdown */}
      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-lg px-5 py-4">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={cn(
                  'btn-press rounded-lg px-3 py-2 text-left text-sm font-medium cursor-pointer',
                  activeSection === item.id
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <Button asChild className="mt-3 w-full" size="sm">
            <a href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
              <FileText className="w-3.5 h-3.5" />
              View Updated Resume
            </a>
          </Button>
        </div>
      )}
    </header>
  )
}
