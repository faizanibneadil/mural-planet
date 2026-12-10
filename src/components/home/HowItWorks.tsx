import { SectionHeading } from '@/components/site/SectionHeading'
import { Steps } from '@/components/site/Steps'

const steps = [
  { title: 'Share your wall', text: 'Send photos and measurements on WhatsApp.' },
  { title: 'Get a design', text: 'We sketch a concept and quote within 48 hours.' },
  { title: 'We paint', text: 'Our team paints on site, usually in under a week.' },
  { title: 'Unveil', text: 'Final touch-ups, varnish and photos for your socials.' },
]

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-12">
      <div className="flex flex-col gap-[26px] rounded-[2rem] bg-accent-soft px-6 py-10 md:px-12 md:py-11">
        <SectionHeading className="md:text-[38px]">How it works</SectionHeading>
        <Steps steps={steps} />
      </div>
    </section>
  )
}
