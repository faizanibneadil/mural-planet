import Link from 'next/link'
import { Arrow } from '@/components/site/icons'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const services = [
  { name: 'Indoor murals', text: 'Dining rooms, lobbies, offices and classrooms.' },
  { name: 'Outdoor walls', text: 'Weather-proof facades and boundary walls.' },
  { name: '3D illusion art', text: 'Selfie walls and floor art people stop for.' },
  { name: 'Logo and branding walls', text: 'Your identity painted at scale.' },
  { name: 'Graffiti and street art', text: 'Bold lettering for youthful spaces.' },
  { name: 'Kids room murals', text: 'Playrooms, nurseries and school spaces.' },
]

const slide = 'transition-transform duration-[250ms] ease-brand group-hover/row:translate-x-2'

export function WhatWePaint() {
  return (
    <section className="wrap grid grid-cols-1 gap-14 py-24 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.4fr)]">
      <div className="flex flex-col gap-5 self-start md:sticky md:top-[140px]">
        <h2 className="reveal">What we paint</h2>
        <p className="text-muted-foreground">
          Every wall is designed for its space, approved by you as a sketch, then hand-painted on site.
        </p>
        <Link href="/services" className={cn(buttonVariants(), 'self-start')}>
          All services <Arrow />
        </Link>
      </div>
      <div className="border-b">
        {services.map((s) => (
          <Link
            key={s.name}
            href="/services"
            className="group/row reveal grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-t py-[26px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto]"
          >
            <span className={cn('font-bold', slide)}>{s.name}</span>
            <p className={cn('text-muted-foreground max-md:hidden', slide)}>{s.text}</p>
            <span aria-hidden="true" className={cn('text-[22px]', slide)}>
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
