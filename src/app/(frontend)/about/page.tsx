import Link from 'next/link'
import { CtaBand } from '@/components/site/CtaBand'
import { Arrow } from '@/components/site/icons'
import { Photo, PhotoPlaceholder } from '@/components/site/Photo'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import wall from '../../../../public/22.jpeg'

export const metadata = { title: 'Mural Planet · About' }

const values = [
  {
    title: 'Designed for the space',
    text: 'Every wall starts with the room, the light and the people who will see it.',
  },
  { title: 'You approve first', text: 'Nothing is painted until you have signed off the sketch and the colours.' },
  { title: 'Built to last', text: 'Weather-proof paint and anti-fade varnish keep the wall bright for years.' },
]

// Placeholder names and photos until the real team details are ready
const team = ['Lead muralist', 'Designer', 'Site lead', 'Client manager']

export default function AboutPage() {
  return (
    <>
      <section className="hero wrap flex flex-col gap-7 pt-[clamp(56px,7vw,96px)] pb-14">
        <h1 data-tag="" className="in max-w-[16ch] text-[clamp(3.25rem,6.6vw,6.75rem)]">
          A Karachi studio of muralists, designers and painters.
        </h1>
        <div className="in in-2 flex flex-wrap items-center gap-x-12 gap-y-6">
          <p className="max-w-[52ch]">
            We help businesses and institutions turn blank walls into spaces people remember, from the first sketch to
            the final coat of varnish.
          </p>
          <Link href="/contact" className={cn(buttonVariants(), 'ml-auto')}>
            Work with us <Arrow />
          </Link>
        </div>
      </section>
      <section className="wrap pb-24">
        <Photo
          image={wall}
          alt="Long roadside mural spelling Karachi above a painted city skyline"
          className="reveal-zoom aspect-21/9 rounded-[40px]"
          sizes="(min-width: 1280px) 1168px, 92vw"
        />
      </section>
      <section className="bg-card">
        <div className="wrap grid grid-cols-1 gap-14 py-24 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.4fr)]">
          <h2 className="reveal">Our story</h2>
          <div className="reveal-right flex flex-col gap-5">
            <p>
              Mural Planet started with a simple idea: the walls of a city should be worth looking at. What began as a
              few commissions for friends&apos; cafes has grown into a studio that paints for restaurants, schools,
              hotels, brands and neighbourhoods across Karachi.
            </p>
            <p>
              Every project still starts the same way, with a visit to the wall, a conversation about the people who
              will see it, and a sketch you approve before we paint.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap flex flex-col gap-11 py-24">
        <h2 className="reveal">What we stand for</h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className={`reveal rv-d${i} flex flex-col gap-3 border-t-[3px] border-primary pt-6`}>
              <h3 className="tracking-[-0.01em]">{v.title}</h3>
              <p className="text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap flex flex-col gap-11 pb-24">
        <h2 className="reveal">The people behind the walls</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {team.map((role, i) => (
            <div key={role} className={`reveal rv-d${i} flex flex-col gap-3.5`}>
              <PhotoPlaceholder label="Team photo" className="aspect-4/5" />
              <div className="flex flex-col">
                <span className="font-bold">[TEAM MEMBER NAME]</span>
                <span className="text-[15px] text-muted-foreground">{role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand
        title="Let's paint something together."
        text="Tell us about your space. We reply with ideas and a quote within a day."
        label="Start a project"
        whatsapp={false}
      />
    </>
  )
}
