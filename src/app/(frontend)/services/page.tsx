import { Faq } from '@/components/services/Faq'
import { Included } from '@/components/services/Included'
import { ProjectSteps } from '@/components/services/ProjectSteps'
import { ServiceCards } from '@/components/services/ServiceCards'
import { ServicesHero } from '@/components/services/ServicesHero'
import { CtaBand } from '@/components/site/CtaBand'

export const metadata = { title: 'Services — Mural Planet' }

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceCards />
      <Included />
      <ProjectSteps />
      <Faq />
      <CtaBand
        title="Not sure which service fits?"
        text="Send us a photo of the wall and tell us about the space. We will suggest the right approach."
        primary={{ label: 'WhatsApp a photo', href: '/contact' }}
        secondary={{ label: 'Call us', href: '/contact' }}
      />
    </>
  )
}
