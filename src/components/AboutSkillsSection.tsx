import React from 'react'
import { ArrowUpRight, Code2, Cpu, Globe, Wrench } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PROFILE, SKILL_GROUPS } from '@/data/portfolio'

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  web: Globe,
  tools: Wrench,
  embedded: Cpu,
}

export const AboutSkillsSection: React.FC = () => {
  return (
    <>
      {/* About Me */}
      <section id="about" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary mb-2">
              Profile
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              About Me
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-foreground/90 max-w-[66ch]">
              {PROFILE.about}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PROFILE.videoPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/45 hover:bg-accent"
              >
                <span>Explore Video Editing &amp; Reels (@cam.dotexe)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* Technical Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="reveal-section mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Technical Skills
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-[52ch]">
              Languages, web technologies, simulation suites, and embedded hardware platforms.
            </p>
          </div>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-2" aria-label="Skill categories">
            <TabsTrigger value="all">All Categories</TabsTrigger>
            {SKILL_GROUPS.map((g) => (
              <TabsTrigger key={g.id} value={g.id}>
                {g.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SKILL_GROUPS.map((group) => {
                const Icon = GROUP_ICONS[group.id]
                return (
                  <Card key={group.id} className="skill-card card-lift">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground border border-primary/15">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <CardTitle className="text-base">{group.label}</CardTitle>
                          <CardDescription className="text-xs mt-0.5">
                            {group.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => {
                          const content = (
                            <Badge
                              variant={item.level ? 'outline' : 'secondary'}
                              className="px-3 py-1 text-xs font-medium hover:border-primary/45 hover:bg-accent hover:text-accent-foreground transition-colors"
                            >
                              <span>{item.name}</span>
                              {item.level && (
                                <span className="text-[10px] font-mono text-muted-foreground">
                                  ({item.level})
                                </span>
                              )}
                            </Badge>
                          )
                          return item.href ? (
                            <a
                              key={item.name}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {content}
                            </a>
                          ) : (
                            <span key={item.name}>{content}</span>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id]
            return (
              <TabsContent key={group.id} value={group.id}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground border border-primary/15">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle>{group.label}</CardTitle>
                        <CardDescription>{group.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((item) => {
                        const content = (
                          <Badge
                            variant="accent"
                            className="px-3.5 py-1.5 text-sm font-medium"
                          >
                            <span>{item.name}</span>
                            {item.level && (
                              <span className="text-xs font-mono opacity-75">
                                {item.level}
                              </span>
                            )}
                          </Badge>
                        )
                        return item.href ? (
                          <a
                            key={item.name}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {content}
                          </a>
                        ) : (
                          <span key={item.name}>{content}</span>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )
          })}
        </Tabs>
      </section>
    </>
  )
}
