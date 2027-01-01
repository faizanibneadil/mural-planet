import { CtaBand } from '@/components/site/CtaBand'
import { CaseStudy } from '@/components/work/CaseStudy'
import { ProjectFilter } from '@/components/work/ProjectFilter'

export const metadata = { title: 'Mural Planet · Work' }

export default function WorkPage() {
  return (
    <>
      <section className="hero wrap flex flex-col gap-6 pt-[clamp(56px,7vw,96px)] pb-12">
        <h1 data-tag="" className="in max-w-[14ch] text-[clamp(3.5rem,7.5vw,7.5rem)] leading-[.96]">
          Walls people stop for.
        </h1>
        <p className="in in-2 max-w-[52ch]">
          A selection of murals we have designed and hand-painted for restaurants, schools, hotels, brands and public
          spaces.
        </p>
      </section>
      <ProjectFilter />
      <CaseStudy />
      <CtaBand
        title="Want your wall on this page?"
        text="Send a photo of the wall on WhatsApp. We reply with ideas and a quote within a day."
      />
    </>
  )
}
