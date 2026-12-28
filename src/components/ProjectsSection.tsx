import React, { useState } from 'react'
import { ArrowUpRight, Cpu, Github, Globe, Bot } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PROJECTS, type ProjectCategory, type ProjectItem } from '@/data/portfolio'

const CATEGORY_ICON = {
  embedded: Cpu,
  software: Globe,
  robotics: Bot,
}

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all')
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
      <div className="reveal-section flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary mb-2">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Engineering Projects
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-[52ch]">
            Hardware, IoT telemetry, autonomous robotics, and web applications built during coursework and competitions.
          </p>
        </div>

        <Tabs value={filter} onValueChange={(v) => setFilter(v as ProjectCategory)}>
          <TabsList aria-label="Filter projects by category">
            <TabsTrigger value="all">All ({PROJECTS.length})</TabsTrigger>
            <TabsTrigger value="embedded">Embedded &amp; IoT</TabsTrigger>
            <TabsTrigger value="robotics">Robotics</TabsTrigger>
            <TabsTrigger value="software">Web &amp; Software</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((project) => {
          const Icon = CATEGORY_ICON[project.category]
          return (
            <Card
              key={project.id}
              className="project-card card-lift flex flex-col h-full cursor-pointer group"
              onClick={() => setSelected(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelected(project)
                }
              }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground border border-primary/15">
                    <Icon className="h-4 w-4" />
                  </div>
                  <Badge variant={project.featured ? 'accent' : 'outline'} className="text-[11px]">
                    {project.badge}
                  </Badge>
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="line-clamp-3 mt-1.5">
                  {project.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>
              </CardContent>

              <CardFooter className="pt-2 border-t border-border/60 mt-auto flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors">
                <span>View project details</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </CardFooter>
            </Card>
          )
        })}
      </div>

      {/* Project detail Radix Dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-xl">
          {selected && (
            <>
              <DialogHeader>
                <div className="mb-2">
                  <Badge variant="accent">{selected.badge}</Badge>
                </div>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{selected.summary}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selected.highlights.map((h) => (
                      <li key={h} className="text-sm leading-relaxed text-foreground flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2">
                    Technologies &amp; Hardware
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="font-mono text-[11px]">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>

                {selected.repoUrl && (
                  <div className="pt-2">
                    <Button asChild size="sm">
                      <a href={selected.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        View on GitHub
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
