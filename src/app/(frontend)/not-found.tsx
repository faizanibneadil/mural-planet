import Link from 'next/link'
import { CtaBand } from '@/components/site/CtaBand'
import { Arrow } from '@/components/site/icons'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata = { title: 'Mural Planet · Page not found' }

const drips = [
  'top-[330px] left-[78px] h-[130px] w-[30px]',
  'top-[352px] left-[162px] h-[86px] w-5',
  'top-[340px] left-[262px] h-[170px] w-[34px]',
  'top-[322px] left-[350px] h-[74px] w-[18px]',
]

const pages = [
  { href: '/work', name: 'Work', text: 'Murals we have painted' },
  { href: '/services', name: 'Services', text: 'Every kind of wall' },
  { href: '/about', name: 'About', text: 'The studio and team' },
  { href: '/contact', name: 'Contact', text: 'Get a free quote' },
]

const slide = 'transition-transform duration-[250ms] ease-brand group-hover/row:translate-x-2'

export default function NotFound() {
  return (
    <>
      <section className="hero wrap grid grid-cols-1 items-center gap-16 pt-14 pb-24 md:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
        <div
          aria-hidden="true"
          className="relative mx-auto h-[500px] w-[440px] max-sm:[zoom:.7]"
        >
          <span className="pop absolute top-5 left-5 h-[380px] w-[400px] rounded-[50%] bg-accent" />
          {drips.map((d) => (
            <span key={d} className={cn('drip absolute rounded-b-full bg-accent', d)} />
          ))}
          <span className="in absolute inset-x-0 top-[130px] text-center text-[150px] leading-none font-extrabold tracking-[-0.05em]">
            404
          </span>
        </div>
        <div className="flex flex-col gap-6">
          <h1 data-tag="Oops!" className="in in-2 text-[clamp(3rem,5.6vw,5.5rem)]">
            This wall is still blank.
          </h1>
          <p className="in in-3 max-w-[46ch]">
            The page you are looking for has moved or never existed. Let us take you back to something worth looking at.
          </p>
          <div className="in in-4">
            <Link href="/" className={cn(buttonVariants())}>
              Back to home <Arrow />
            </Link>
          </div>
          <div className="in in-4 mt-4 border-b">
            {pages.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group/row reveal grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-t py-[26px]"
              >
                <span className={cn('flex flex-col', slide)}>
                  <span className="font-bold">{p.name}</span>
                  <span className="text-[15px] text-muted-foreground">{p.text}</span>
                </span>
                <span aria-hidden="true" className={cn('text-[22px]', slide)}>
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Have a blank wall of your own?"
        text="Send a photo on WhatsApp. We reply with ideas and a quote within a day."
      />
    </>
  )
}
