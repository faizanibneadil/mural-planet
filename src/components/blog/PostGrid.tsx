'use client'

import { useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/site/SectionHeading'
import p1 from '../../../public/12.jpeg'
import p2 from '../../../public/21.jpeg'
import p3 from '../../../public/17.jpeg'
import p4 from '../../../public/18.jpeg'
import p5 from '../../../public/11.jpeg'
import p6 from '../../../public/9.jpeg'

type Post = { title: string; tag: string; mins: number; image: StaticImageData }

const categories = ['All', 'Guides', 'Ideas', 'Care', 'Projects']

const posts: Post[] = [
  { title: '8 mural ideas for restaurants and cafes', tag: 'Ideas', mins: 5, image: p1 },
  { title: 'Keeping an outdoor mural bright through summer', tag: 'Care', mins: 4, image: p2 },
  { title: 'Briefing a muralist: what to prepare', tag: 'Guides', mins: 7, image: p3 },
  { title: 'Behind the alphabet corridor in Gulshan', tag: 'Projects', mins: 3, image: p4 },
  { title: 'Brand walls that work harder than billboards', tag: 'Ideas', mins: 5, image: p5 },
  { title: '3D illusion art: how the trick works', tag: 'Guides', mins: 6, image: p6 },
]

export function PostGrid() {
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? posts : posts.filter((p) => p.tag === category)

  return (
    <section className="bg-card">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 py-14 md:px-12 md:pb-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-6">
          <SectionHeading>Latest articles</SectionHeading>
          <div className="flex flex-wrap gap-2 md:ml-auto">
            {categories.map((c) => (
              <Button
                key={c}
                size="sm"
                variant={c === category ? 'default' : 'outline'}
                aria-pressed={c === category}
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <div key={p.title} className="flex flex-col gap-3">
              <Image
                src={p.image}
                alt={p.title}
                className="h-[210px] w-full rounded-[28px] object-cover"
                sizes="(min-width: 1024px) 400px, 100vw"
              />
              <div className="flex items-center gap-2.5">
                <Badge className="rounded-full bg-highlight px-2.5 py-[3px] text-xs font-normal tracking-[0.02em] normal-case text-highlight-foreground">
                  {p.tag}
                </Badge>
                <span className="text-[13px] text-muted-foreground">{p.mins} min read</span>
              </div>
              <h3 className="font-heading text-[21px] leading-[1.25] font-bold">{p.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
