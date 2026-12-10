import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import cafe from '../../../public/2.jpeg'
import illustration from '../../../public/17.jpeg'
import graffiti from '../../../public/9.jpeg'
import outdoor from '../../../public/14.jpeg'

const photo = 'h-full w-full rounded-xl object-cover'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-end gap-10 px-5 pt-10 pb-16 md:px-12 lg:grid-cols-[420px_minmax(0,1fr)]">
      <div className="flex flex-col gap-5 pb-3">
        <Badge className="rounded-full bg-accent-soft px-2.5 py-[3px] text-[13px] font-normal tracking-[0.02em] normal-case text-accent-soft-foreground">
          Mural studio · Karachi
        </Badge>
        <h1 className="text-5xl leading-[1.02] md:text-[62px]">Walls that bring people in.</h1>
        <p className="text-lg text-pretty">
          Hand-painted murals for restaurants, schools, hotels, brands and public spaces across Karachi.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/contact" className={cn(buttonVariants({ size: 'lg' }))}>
            Get a free quote
          </Link>
          <Link href="/work" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }))}>
            See our work
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] grid-rows-[160px_140px] gap-3.5 md:grid-rows-[220px_200px]">
        <Image src={cafe} alt="Cafe mural, wide shot" className={`row-span-2 ${photo}`} priority sizes="40vw" />
        <Image src={illustration} alt="Illustrated feature wall" className={photo} sizes="20vw" />
        <Image src={graffiti} alt="Graffiti lettering wall" className={photo} sizes="20vw" />
        <Image src={outdoor} alt="Outdoor Karachi wall" className={`col-span-2 ${photo}`} sizes="40vw" />
      </div>
    </section>
  )
}
