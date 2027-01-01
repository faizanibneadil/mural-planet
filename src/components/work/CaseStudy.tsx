import { Photo } from '@/components/site/Photo'
import cafe from '../../../public/3.jpeg'

const rows = [
  { label: 'Brief', text: 'Give a plain dining-room wall a reason for guests to take out their phones.' },
  { label: 'Idea', text: 'A coastline scene that wraps the corner, sketched around the seating plan.' },
  { label: 'Result', text: 'Painted in five days, and now the most photographed corner of the cafe.' },
]

export function CaseStudy() {
  return (
    <section className="drips mb-[72px] bg-primary text-primary-foreground">
      <div className="wrap grid grid-cols-1 items-center gap-14 py-24 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Photo
          image={cafe}
          alt="Cafe dining room with a hand-painted wall behind the tables"
          className="reveal-left aspect-4/3 rounded-[32px]"
          sizes="(min-width: 1280px) 610px, (min-width: 821px) 50vw, 100vw"
        />
        <div className="reveal-right flex flex-col gap-7">
          <h2>How a plain cafe wall became the busiest corner in the room</h2>
          <dl className="flex flex-col border-b border-primary-border text-paper">
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[100px_1fr] gap-4 border-t border-primary-border py-[18px]">
                <dt className="font-bold text-accent">{r.label}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
