import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { Tag } from '@/components/site/Tag'
import { cn } from '@/lib/utils'
import wall from '../../../public/22.jpeg'

export function AboutHero() {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-5 pt-10 pb-14 md:px-12 lg:grid-cols-[minmax(0,1fr)_460px] lg:py-0">
      <div className="flex flex-col gap-5 lg:pt-10 lg:pb-14">
        <Tag>About Mural Planet</Tag>
        <h1 className="text-5xl leading-[1.04] md:text-[62px]">A Karachi studio of muralists, designers and painters.</h1>
        <p className="max-w-[620px] text-lg text-pretty">
          We help businesses and institutions turn blank walls into spaces people remember — from the first sketch to the
          final coat of varnish.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/contact" className={cn(buttonVariants({ size: 'lg' }))}>
            Work with us
          </Link>
          <Link href="/work" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }))}>
            See our work
          </Link>
        </div>
      </div>
      <Image
        src={wall}
        alt="Karachi skyline mural on a street wall"
        className="h-[300px] w-full rounded-[2rem] object-cover md:h-[420px]"
        priority
        sizes="(min-width: 1024px) 460px, 100vw"
      />
    </section>
  )
}
