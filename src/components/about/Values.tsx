import { SectionHeading } from '@/components/site/SectionHeading'

const values = [
  { title: 'Designed for the space', text: 'Every wall starts with the room, the light and the people who will see it.' },
  { title: 'You approve first', text: 'Nothing is painted until you have signed off the sketch and colours.' },
  { title: 'Built to last', text: 'Weather-proof paints and anti-fade varnish keep the wall bright for years.' },
]

export function Values() {
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 py-16 md:px-12">
      <SectionHeading>What we stand for</SectionHeading>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {values.map((v, i) => (
          <div key={v.title} className="flex flex-col gap-2.5 rounded-[1.75rem] bg-card p-7">
            <span
              aria-hidden="true"
              className="grid size-12 flex-none place-items-center rounded-full bg-accent font-heading text-xl font-bold text-accent-foreground"
            >
              {i + 1}
            </span>
            <span className="font-heading text-[22px] font-bold">{v.title}</span>
            <span className="text-[15px] text-foreground/85">{v.text}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
