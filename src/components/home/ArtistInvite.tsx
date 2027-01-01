import Link from 'next/link'
import { Arrow, Check } from '@/components/site/icons'
import { Photo } from '@/components/site/Photo'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import mural from '../../../public/17.jpeg'

const perks = [
  'Paid projects matched to your style',
  'Materials and site access arranged',
  'Your name credited on every wall',
]

export function ArtistInvite() {
  return (
    <section className="wrap pb-[88px]">
      <div className="reveal-zoom grid grid-cols-1 items-center gap-12 rounded-[40px] bg-primary p-[clamp(32px,5vw,64px)] text-primary-foreground md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-[22px]">
          <h2>Are you a muralist? Paint with us.</h2>
          <p className="text-primary-muted">
            Join the Mural Planet artist network and get matched to paid mural projects across Karachi. We bring the
            clients and the walls, you bring the art.
          </p>
          <ul className="flex flex-col gap-3 text-paper">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <Check className="size-7 text-sm" />
                {p}
              </li>
            ))}
          </ul>
          <Link href="/artists" className={cn(buttonVariants({ variant: 'inverted' }), 'self-start')}>
            Register as an artist <Arrow />
          </Link>
        </div>
        <Photo
          image={mural}
          alt="Mural of a photographer with a camera and a laptop on a yellow wall"
          className="reveal-right aspect-4/3 rounded-[32px]"
          sizes="(min-width: 1280px) 480px, (min-width: 821px) 40vw, 90vw"
        />
      </div>
    </section>
  )
}
