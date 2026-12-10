import { phoneUrl, whatsappUrl } from '@/components/contact/contact-details'
import { NotFoundHero } from '@/components/not-found/NotFoundHero'
import { PopularPages } from '@/components/not-found/PopularPages'
import { CtaBand } from '@/components/site/CtaBand'

export const metadata = { title: 'Page not found — Mural Planet' }

export default function NotFound() {
  return (
    <>
      <NotFoundHero />
      <PopularPages />
      <CtaBand
        title="Have a blank wall of your own?"
        text="Send a photo on WhatsApp. We reply with ideas and a quote within a day."
        primary={{ label: 'WhatsApp a photo', href: whatsappUrl }}
        secondary={{ label: 'Call us', href: phoneUrl }}
      />
    </>
  )
}
