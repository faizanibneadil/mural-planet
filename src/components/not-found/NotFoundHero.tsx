import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { Tag } from '@/components/site/Tag'
import { cn } from '@/lib/utils'

// Paint drips under the orange blob: [top, left, width, height] in % of the 440×480 artwork
const drips = [
  ['62.5%', '15.909%', '5.909%', '25%'],
  ['68.75%', '34.091%', '4.091%', '16.667%'],
  ['66.667%', '56.818%', '6.818%', '31.25%'],
  ['62.5%', '75%', '3.636%', '14.583%'],
]

export function NotFoundHero() {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-5 pt-10 pb-16 md:px-12 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-14">
      <div aria-hidden="true" className="@container relative mx-auto aspect-[440/480] w-full max-w-[440px]">
        <span className="absolute top-[4.167%] left-[4.545%] h-[79.167%] w-[90.909%] rounded-[50%] bg-accent" />
        {drips.map(([top, left, width, height]) => (
          <span key={left} className="absolute rounded-b-full bg-accent" style={{ top, left, width, height }} />
        ))}
        <span className="absolute inset-x-0 top-1/4 text-center font-heading text-[34.09cqw] leading-none font-extrabold tracking-[-0.04em]">
          404
        </span>
      </div>
      <div className="flex flex-col gap-5">
        <Tag className="self-start">Page not found</Tag>
        <h1 className="text-5xl leading-[1.04] md:text-[62px]">This wall is still blank.</h1>
        <p className="max-w-[520px] text-lg text-pretty">
          The page you are looking for has moved or never existed. Let us take you back to something worth looking at.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/" className={cn(buttonVariants({ size: 'lg' }))}>
            Back to home
          </Link>
          <Link href="/work" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }))}>
            See our work
          </Link>
        </div>
      </div>
    </section>
  )
}
