import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { Tag } from '@/components/site/Tag'
import { cn } from '@/lib/utils'

const stats = [
  { value: '120+', label: 'walls painted', className: 'bg-card' },
  { value: '6', label: 'kinds of space', className: 'bg-card' },
  { value: '48h', label: 'to your first sketch', className: 'bg-accent' },
]

export function WorkHero() {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-end gap-10 px-5 pt-10 pb-14 md:px-12 lg:grid-cols-[minmax(0,1fr)_420px]">
      <div className="flex max-w-[676px] flex-col gap-5">
        <Tag>Portfolio · Karachi</Tag>
        <h1 className="text-5xl leading-[1.04] md:text-[62px]">Walls that people stop for.</h1>
        <p className="max-w-[620px] text-lg text-pretty">
          A selection of murals we have designed and hand-painted for restaurants, schools, hotels, brands and public
          spaces.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/contact" className={cn(buttonVariants({ size: 'lg' }))}>
            Start your wall
          </Link>
          <Link href="/services" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }))}>
            Our services
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.value} className={cn('flex flex-col gap-0.5 rounded-[1.5rem] px-[18px] py-5', s.className)}>
            <span className="font-heading text-[28px] font-bold md:text-[34px]">{s.value}</span>
            <span className="text-sm">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
