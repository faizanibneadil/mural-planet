import Link from 'next/link'
import { Included } from '@/components/services/Included'
import { ServiceCards } from '@/components/services/ServiceCards'
import { CtaBand } from '@/components/site/CtaBand'
import { Faq } from '@/components/site/Faq'
import { Arrow } from '@/components/site/icons'
import { Steps } from '@/components/site/Steps'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata = { title: 'Mural Planet · Services' }

const steps = [
  { title: 'Site visit', text: 'We measure the wall and talk through the space.' },
  { title: 'Sketch', text: 'A design concept and quote within 48 hours.' },
  { title: 'Approve', text: 'We refine the sketch until it is right.' },
  { title: 'Paint', text: 'Our team paints on site, usually in under a week.' },
  { title: 'Handover', text: 'Varnish, touch-ups and photos of the finished wall.' },
]

const questions = [
  {
    q: 'How long does a mural take?',
    a: 'Most indoor walls take 3 to 7 days after design approval. Large outdoor walls can take two to three weeks.',
  },
  {
    q: 'Do you design it, or do we?',
    a: 'Both work. We can design from scratch around your brand, or paint from your artwork.',
  },
  {
    q: 'How long will an outdoor mural last?',
    a: 'With weather-proof paint and varnish, outdoor walls stay bright for years. We can also schedule touch-ups.',
  },
  {
    q: 'Do you work outside Karachi?',
    a: 'Yes, across Sindh and beyond. Travel and stay are added to the quote.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <section className="hero wrap flex flex-col items-center gap-6 pt-[clamp(56px,7vw,96px)] pb-16 text-center">
        <h1 data-tag="" className="in max-w-[13ch] text-[clamp(3.5rem,7.2vw,7.25rem)] leading-[.96]">
          Every kind of wall, painted by hand.
        </h1>
        <p className="in in-2 max-w-[50ch]">
          From one feature wall to a full building exterior, each mural is designed for its space and approved by you
          first.
        </p>
        <div className="in in-3">
          <Link href="/contact" className={cn(buttonVariants())}>
            Get a free quote <Arrow />
          </Link>
        </div>
      </section>
      <ServiceCards />
      <Included />
      <section className="wrap flex flex-col gap-11 py-24">
        <h2 className="reveal">How a project runs</h2>
        <Steps steps={steps} line />
      </section>
      <Faq title="Questions clients ask" items={questions} />
      <CtaBand
        title="Not sure which service fits?"
        text="Send us a photo of the wall and tell us about the space. We will suggest the right approach."
      />
    </>
  )
}
