'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ProjectCard, type Project } from '@/components/site/ProjectCard'
import { SectionHeading } from '@/components/site/SectionHeading'

const sectors = ['All', 'Restaurants', 'Schools', 'Hotels', 'Brands', 'Public']

export function ProjectGrid({ title, projects }: { title: string; projects: Project[] }) {
  const [sector, setSector] = useState('All')
  const shown = sector === 'All' ? projects : projects.filter((p) => p.sector === sector)

  return (
    <section className="bg-card">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 py-14 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-6">
          <SectionHeading>{title}</SectionHeading>
          <div className="flex flex-wrap gap-2 md:ml-auto">
            {sectors.map((s) => (
              <Button
                key={s}
                size="sm"
                variant={s === sector ? 'default' : 'outline'}
                aria-pressed={s === sector}
                onClick={() => setSector(s)}
              >
                {s}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
