import { AboutHero } from '@/components/about/AboutHero'
import { Numbers } from '@/components/about/Numbers'
import { Story } from '@/components/about/Story'
import { Team } from '@/components/about/Team'
import { Values } from '@/components/about/Values'
import { CtaBand } from '@/components/site/CtaBand'

export const metadata = { title: 'About — Mural Planet' }

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Story />
      <Values />
      <Numbers />
      <Team />
      <CtaBand
        title="Let's paint something together."
        text="Tell us about your space. We reply with ideas and a quote within a day."
        primary={{ label: 'Start a project', href: '/contact' }}
        secondary={{ label: 'See our work', href: '/work' }}
      />
    </>
  )
}
