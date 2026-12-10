import { ContactHero } from '@/components/contact/ContactHero'
import { ContactInfo } from '@/components/contact/ContactInfo'
import { QuoteForm } from '@/components/contact/QuoteForm'
import { phone, phoneUrl } from '@/components/contact/contact-details'
import { CtaBand } from '@/components/site/CtaBand'

export const metadata = { title: 'Contact — Mural Planet' }

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-8 px-5 pb-16 md:px-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <QuoteForm />
        <ContactInfo />
      </section>
      <CtaBand
        title="Prefer to talk it through?"
        text="Call us during studio hours and we will walk you through ideas, timing and next steps."
        primary={{ label: `Call ${phone}`, href: phoneUrl }}
      />
    </>
  )
}
