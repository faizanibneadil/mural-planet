import { AllProjects } from '@/components/work/AllProjects'
import { CaseStudy } from '@/components/work/CaseStudy'
import { WorkHero } from '@/components/work/WorkHero'
import { CtaBand } from '@/components/site/CtaBand'

export const metadata = { title: 'Work — Mural Planet' }

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <AllProjects />
      <CaseStudy />
      <CtaBand
        title="Want your wall on this page?"
        text="Send a photo of the wall on WhatsApp. We reply with ideas and a quote within a day."
        primary={{ label: 'WhatsApp a photo', href: '/contact' }}
        secondary={{ label: 'Call us', href: '/contact' }}
      />
    </>
  )
}
