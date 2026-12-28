import React from 'react'
import { Award, Download, GraduationCap, Trophy, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ACHIEVEMENTS, ACTIVITIES, EDUCATION, PROFILE } from '@/data/portfolio'

export const EducationAchievements: React.FC = () => {
  return (
    <>
      <Separator className="mx-auto max-w-6xl" />

      {/* Education Timeline */}
      <section id="education" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="reveal-section flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary mb-2">
              Academics
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Education
            </h2>
          </div>

          <Button asChild variant="outline" size="sm">
            <a href={PROFILE.resumePdf} download="Shreyas_A_Jain_Resume.pdf">
              <Download className="w-3.5 h-3.5" />
              Download Updated Resume
            </a>
          </Button>
        </div>

        <div className="relative pl-6 sm:pl-9">
          {/* Animated timeline rail */}
          <div
            className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-[2px] bg-border overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div className="edu-spine h-full w-full bg-primary origin-top scale-y-0" />
          </div>

          <div className="space-y-6">
            {EDUCATION.map((item) => (
              <div key={item.degree} className="edu-item relative">
                <span
                  className="absolute -left-6 sm:-left-9 top-6 flex h-4 w-4 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 border-primary bg-background shadow-sm"
                  aria-hidden="true"
                >
                  <GraduationCap className="hidden sm:block h-3 w-3 text-primary" />
                </span>

                <Card className="card-lift">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-medium text-muted-foreground">
                        {item.period}
                      </span>
                      <Badge variant="accent" className="font-mono text-[11px]">
                        {item.score}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{item.degree}</CardTitle>
                    <CardDescription className="font-medium text-foreground/80">
                      {item.institution}, {item.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.details}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-6xl" />

      {/* Certifications, Achievements & Extra-Curriculars */}
      <section id="achievements" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="reveal-section mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary mb-2">
            Recognition &amp; Campus Life
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Achievements &amp; Activities
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Achievements */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground flex items-center gap-2">
              <Trophy className="w-3.5 h-3.5 text-primary" />
              Certifications &amp; Achievements
            </h3>
            {ACHIEVEMENTS.map((a) => (
              <Card key={a.title} className="achieve-card card-lift">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground border border-primary/15">
                    {a.kind === 'Winner' ? (
                      <Trophy className="h-4 w-4" />
                    ) : (
                      <Award className="h-4 w-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Badge variant={a.kind === 'Winner' ? 'default' : 'secondary'} className="text-[10.5px]">
                        {a.kind}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">{a.year}</span>
                    </div>
                    <div className="font-semibold text-foreground">{a.title}</div>
                    <div className="text-sm text-muted-foreground mt-0.5">{a.org}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Extra-curriculars */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-primary" />
              Extra-Curricular Activities
            </h3>
            <Card>
              <CardContent className="p-5 divide-y divide-border">
                {ACTIVITIES.map((act) => (
                  <div key={act.org} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm text-foreground">{act.role}</span>
                      <span className="text-xs font-medium text-primary">{act.org}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{act.detail}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
