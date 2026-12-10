'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ProjectCard, type Project } from '@/components/site/ProjectCard'
import { SectionHeading } from '@/components/site/SectionHeading'
import cafe from '../../../public/12.jpeg'
import school from '../../../public/18.jpeg'
import hotel from '../../../public/15.jpeg'
import brand from '../../../public/21.jpeg'
import community from '../../../public/7.jpeg'
import pizza from '../../../public/11.jpeg'

const sectors = ['All', 'Restaurants', 'Schools', 'Hotels', 'Brands', 'Public']

const projects: Project[] = [
  { name: 'Seaside cafe wall', meta: 'Restaurant · Clifton', sector: 'Restaurants', image: cafe },
  { name: 'Alphabet corridor', meta: 'School · Gulshan', sector: 'Schools', image: school },
  { name: 'Lobby feature wall', meta: 'Hotel · Saddar', sector: 'Hotels', image: hotel },
  { name: 'Product launch wall', meta: 'Brand · Tariq Road', sector: 'Brands', image: brand },
  { name: 'Community wall', meta: 'Public · Lyari', sector: 'Public', image: community },
  { name: '3D rooftop terrace', meta: 'Restaurant · DHA', sector: 'Restaurants', image: pizza },
]

export function RecentWalls() {
  const [sector, setSector] = useState('All')
  const shown = sector === 'All' ? projects : projects.filter((p) => p.sector === sector)

  return (
    <section className="bg-card">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 py-14 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-6">
          <SectionHeading>Recent walls</SectionHeading>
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
