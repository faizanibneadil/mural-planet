import Link from 'next/link'
import { Arrow } from '@/components/site/icons'
import { ProjectCard } from '@/components/site/ProjectCard'
import { projects } from '@/components/site/projects'
import { cn } from '@/lib/utils'

export function RecentWalls() {
  return (
    <section className="bg-card">
      <div className="wrap flex flex-col gap-10 py-[88px]">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
          <h2 className="reveal">Recent walls</h2>
          <Link href="/work" className="group/link ml-auto border-b-2 border-accent pb-0.5 font-semibold">
            See all work <Arrow />
          </Link>
        </div>
        {/* Three staggered columns; on phones a plain grid of squares */}
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-3 md:gap-6">
          {[0, 1, 2].map((col) => (
            <div key={col} className={cn('contents md:flex md:flex-col md:gap-8', col === 1 && 'md:pt-16')}>
              {[projects[col], projects[col + 3]].map((p, row) => (
                <Link key={p.name} href="/work" className={`group/link reveal rv-d${col}`}>
                  <ProjectCard
                    project={p}
                    aspect={cn('aspect-square', (col + row) % 2 === 0 ? 'md:aspect-4/5' : 'md:aspect-4/3')}
                  />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
