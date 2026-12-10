import { SectionHeading } from '@/components/site/SectionHeading'
import { Steps } from '@/components/site/Steps'

const steps = [
  { title: 'Site visit', text: 'We measure the wall and talk through the space.' },
  { title: 'Sketch', text: 'You get a design concept and quote within 48 hours.' },
  { title: 'Approve', text: 'We refine the sketch until it is right.' },
  { title: 'Paint', text: 'Our team paints on site, usually in under a week.' },
  { title: 'Handover', text: 'Varnish, touch-ups and photos of the finished wall.' },
]

export function ProjectSteps() {
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 py-16 md:px-12">
      <SectionHeading>How a project runs</SectionHeading>
      <Steps steps={steps} className="lg:grid-cols-5" />
    </section>
  )
}
