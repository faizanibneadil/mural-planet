'use client'

import { useState } from 'react'
import { ProjectCard } from '@/components/site/ProjectCard'
import { projects } from '@/components/site/projects'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const sectors = ['All', 'Restaurants', 'Schools', 'Hotels', 'Brands', 'Public']

export function ProjectFilter() {
  const [sector, setSector] = useState('All')
  const shown = projects.filter((p) => sector === 'All' || p.sector === sector)

  return (
    <section className="wrap flex flex-col items-start gap-8 pb-24">
      <ToggleGroup
        aria-label="Filter projects by type of space"
        value={[sector]}
        // Pressing the active filter again sends an empty list: keep the filter on
        onValueChange={([next]) => next && setSector(next)}
        spacing={1}
        className="reveal-fade flex-wrap rounded-full border bg-paper p-[5px] max-md:rounded-[28px]"
      >
        {sectors.map((s) => (
          <ToggleGroupItem key={s} value={s}>
            {s}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="grid w-full grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
        {shown.map((p, i) => (
          <div key={p.name} className={`reveal rv-d${i % 3}`}>
            <ProjectCard project={p} aspect="aspect-4/3" />
          </div>
        ))}
      </div>
    </section>
  )
}
