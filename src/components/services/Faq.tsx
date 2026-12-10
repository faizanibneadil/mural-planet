'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SectionHeading } from '@/components/site/SectionHeading'

const faqs = [
  {
    q: 'How long does a mural take?',
    a: 'Most indoor walls take 3–7 days after design approval. Large outdoor walls can take two to three weeks.',
  },
  {
    q: 'Do you design it or do we?',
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

export function Faq() {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 pb-16 md:px-12 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12">
      <SectionHeading>Questions clients ask</SectionHeading>
      <Accordion defaultValue={[0]} className="gap-2.5">
        {faqs.map((f, i) => (
          <AccordionItem key={f.q} value={i} className="rounded-[1.5rem] border-0 bg-card px-6 py-[18px]">
            <AccordionTrigger className="items-center py-0 text-[17px] hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
              {f.q}
              <span aria-hidden="true" className="ml-auto text-xl font-normal text-accent-strong">
                <span className="group-aria-expanded/accordion-trigger:hidden">+</span>
                <span className="hidden group-aria-expanded/accordion-trigger:inline">–</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pt-2 pb-0 text-[15px] text-foreground/85">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
