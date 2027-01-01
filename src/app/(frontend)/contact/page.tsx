import { ContactInfo } from '@/components/contact/ContactInfo'
import { QuoteForm } from '@/components/contact/QuoteForm'
import { phone, phoneUrl } from '@/components/site/contact-details'
import { CtaBand } from '@/components/site/CtaBand'

export const metadata = { title: 'Mural Planet · Contact' }

export default function ContactPage() {
  return (
    <>
      <section className="hero wrap flex flex-col gap-4 pt-14 pb-10">
        <h1 data-tag="Say hi!" className="in text-[clamp(3rem,6vw,5.75rem)]">
          Tell us about your wall.
        </h1>
        <p className="in in-2 max-w-[52ch]">
          Fill in the form, or send a photo of the wall on WhatsApp. We reply with ideas and a quote within a day.
        </p>
      </section>
      <section className="wrap grid grid-cols-1 items-start gap-8 pb-[88px] md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <QuoteForm />
        <ContactInfo />
      </section>
      <CtaBand
        title="Prefer to talk it through?"
        text="Call during studio hours and we will walk you through ideas, timing and next steps."
        label={`Call ${phone}`}
        href={phoneUrl}
        whatsapp={false}
      />
    </>
  )
}
