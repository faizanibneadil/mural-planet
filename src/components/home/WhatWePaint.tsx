import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { SectionHeading } from '@/components/site/SectionHeading'
import { cn } from '@/lib/utils'

const services = [
  { name: 'Indoor murals', text: 'Dining rooms, lobbies, offices and classrooms', price: 300 },
  { name: 'Outdoor & exterior walls', text: 'Weather-proof paints for facades and boundary walls', price: 400 },
  { name: '3D illusion art', text: 'Selfie walls and floor art that people stop for', price: 600 },
  { name: 'Logo & branding walls', text: 'Your identity painted at scale', price: 450 },
  { name: 'Graffiti & street art', text: 'Bold lettering and colour for youthful spaces', price: 350 },
  { name: 'Kids room murals', text: 'Playrooms, nurseries and school spaces', price: 300 },
]

export function WhatWePaint() {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-5 py-16 md:px-12 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="flex flex-col gap-3">
        <SectionHeading>What we paint</SectionHeading>
        <p className="text-base text-foreground/85">
          Every wall is designed for its space, approved by you as a sketch, then hand-painted on site.
        </p>
        <Link href="/services" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'self-start px-1.5')}>
          All services →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {services.map((s) => (
          <div key={s.name} className="flex flex-col gap-2 rounded-xl bg-card p-[26px]">
            <span className="font-heading text-[22px] leading-tight font-bold">{s.name}</span>
            <span className="flex-1 text-[15px] text-foreground/85">{s.text}</span>
            <span className="text-[15px] font-semibold">from PKR {s.price} / sq ft</span>
          </div>
        ))}
      </div>
    </section>
  )
}
