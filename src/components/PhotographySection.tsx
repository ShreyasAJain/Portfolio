import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { PHOTOS, type PhotoItem } from '@/data/portfolio'

export const PhotographySection: React.FC = () => {
  const [selected, setSelected] = useState<PhotoItem | null>(null)

  const navigatePhoto = (dir: -1 | 1) => {
    setSelected((curr) => {
      if (!curr) return null
      const idx = PHOTOS.findIndex((p) => p.id === curr.id)
      return PHOTOS[(idx + dir + PHOTOS.length) % PHOTOS.length]
    })
  }

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigatePhoto(-1)
      if (e.key === 'ArrowRight') navigatePhoto(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <>
      <Separator className="mx-auto max-w-6xl" />

      <section id="photography" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="reveal-section mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary mb-2">
              Beyond Engineering
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Photography
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-[52ch]">
              I love capturing moments, light, patterns, and nature — here are a few favorite frames.
            </p>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {PHOTOS.length} curated shots · Click to inspect
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
          {PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelected(photo)}
              aria-label={`Open ${photo.title}`}
              className="photo-tile group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3.5">
                <div className="flex justify-end">
                  <span className="rounded-full bg-black/50 p-1.5 text-white backdrop-blur-sm">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">{photo.title}</div>
                  <div className="text-[10.5px] text-white/75 line-clamp-1">{photo.caption}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox Radix Dialog */}
        <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
          <DialogContent className="max-w-3xl p-3 sm:p-4 bg-card/98">
            {selected && (
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl bg-black/90 flex items-center justify-center max-h-[68vh]">
                  <img
                    src={selected.src}
                    alt={selected.title}
                    className="max-h-[68vh] w-auto object-contain"
                  />
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full opacity-90"
                    onClick={() => navigatePhoto(-1)}
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full opacity-90"
                    onClick={() => navigatePhoto(1)}
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="px-1 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <DialogTitle className="text-base">{selected.title}</DialogTitle>
                    <DialogDescription className="text-xs mt-0.5">
                      {selected.caption}
                    </DialogDescription>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(selected.id).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </section>
    </>
  )
}
