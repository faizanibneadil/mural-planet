import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import indoor from '../../../public/2.jpeg'
import outdoor from '../../../public/14.jpeg'
import illusion from '../../../public/17.jpeg'
import brand from '../../../public/11.jpeg'
import graffiti from '../../../public/9.jpeg'
import kids from '../../../public/18.jpeg'

const services = [
  {
    name: 'Indoor murals',
    text: 'Dining rooms, lobbies, offices and classrooms, designed around how the room is used.',
    tags: ['Restaurants', 'Offices', 'Lobbies'],
    image: indoor,
  },
  {
    name: 'Outdoor & exterior walls',
    text: 'Facades and boundary walls in weather-proof paint with anti-fade varnish.',
    tags: ['Facades', 'Boundary walls', 'Rooftops'],
    image: outdoor,
  },
  {
    name: '3D illusion art',
    text: 'Selfie walls and floor art built around a single viewing point.',
    tags: ['Cafes', 'Malls', 'Events'],
    image: illusion,
  },
  {
    name: 'Logo & branding walls',
    text: 'Your identity painted at scale, matched to your brand colours.',
    tags: ['Shops', 'Offices', 'Launches'],
    image: brand,
  },
  {
    name: 'Graffiti & street art',
    text: 'Bold lettering and colour for youthful, high-energy spaces.',
    tags: ['Gyms', 'Campuses', 'Streets'],
    image: graffiti,
  },
  {
    name: 'Kids room murals',
    text: 'Playrooms, nurseries and school spaces in safe, low-odour paint.',
    tags: ['Nurseries', 'Schools', 'Homes'],
    image: kids,
  },
]

export function ServiceCards() {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-5 px-5 pb-16 sm:grid-cols-2 md:px-12 lg:grid-cols-3">
      {services.map((s, i) => (
        <div key={s.name} className="flex flex-col gap-4 rounded-[2rem] bg-card p-3.5">
          <Image
            src={s.image}
            alt={s.name}
            className="h-[220px] w-full rounded-[1.5rem] object-cover"
            sizes="(min-width: 1024px) 400px, 100vw"
          />
          <div className="flex flex-col gap-2 px-3 pb-3.5">
            <div className="flex items-baseline gap-3">
              <span className="text-sm font-bold text-accent-strong">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-heading text-2xl font-bold">{s.name}</span>
            </div>
            <span className="text-[15px]">{s.text}</span>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {s.tags.map((t) => (
                <Badge
                  key={t}
                  className="rounded-full bg-highlight px-2.5 py-[3px] text-xs font-normal tracking-[0.02em] normal-case text-highlight-foreground"
                >
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
