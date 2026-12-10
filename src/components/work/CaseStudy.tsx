import Image from 'next/image'
import { SectionHeading } from '@/components/site/SectionHeading'
import { Tag } from '@/components/site/Tag'
import cafe from '../../../public/3.jpeg'

const rows = [
  { label: 'Brief', text: 'Give a plain dining-room wall a reason for guests to take out their phones.' },
  { label: 'Idea', text: 'A coastline scene that wraps around the corner, sketched around the seating plan.' },
  { label: 'Result', text: 'Painted in five days and now the most photographed corner of the cafe.' },
]

export function CaseStudy() {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 py-16 md:px-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <Image
        src={cafe}
        alt="Seaside cafe wall, Clifton"
        className="h-[300px] w-full rounded-[2rem] object-cover md:h-[460px]"
        sizes="(min-width: 1024px) 620px, 100vw"
      />
      <div className="flex flex-col gap-[18px]">
        <Tag>Case study</Tag>
        <SectionHeading>Seaside cafe wall, Clifton</SectionHeading>
        <div className="flex flex-col gap-3.5">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[96px_1fr] gap-3">
              <span className="font-bold">{r.label}</span>
              <span>{r.text}</span>
            </div>
          ))}
        </div>
        <figure className="rounded-[1.5rem] bg-accent-soft px-6 py-[22px] text-[17px] leading-normal">
          <blockquote>“Guests now ask to sit by the mural.”</blockquote>
          <figcaption className="mt-1.5 text-sm font-semibold">Cafe owner, Clifton</figcaption>
        </figure>
      </div>
    </section>
  )
}
