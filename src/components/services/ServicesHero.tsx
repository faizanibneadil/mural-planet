import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { Tag } from '@/components/site/Tag'
import { cn } from '@/lib/utils'

export function ServicesHero() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-10 pb-14 md:px-12">
      <div className="flex max-w-[764px] flex-col gap-5">
        <Tag>Services</Tag>
        <h1 className="text-5xl leading-[1.04] md:text-[62px]">Every kind of wall, painted by hand.</h1>
        <p className="max-w-[620px] text-lg text-pretty">
          From a single feature wall to a full building exterior, each mural is designed for its space and approved by
          you before a brush touches the wall.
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
    </section>
  )
}
