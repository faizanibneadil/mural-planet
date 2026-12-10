import { SectionHeading } from '@/components/site/SectionHeading'

const reviews = [
  {
    quote: 'Guests now ask to sit by the mural. It has become the most photographed corner of the cafe.',
    who: 'Cafe owner, Clifton',
  },
  {
    quote: 'The team worked after school hours and finished the corridor in five days. The children love it.',
    who: 'Principal, school in Gulshan',
  },
  {
    quote: 'Our outdoor brand wall has run longer than any billboard we paid for, at a fraction of the cost.',
    who: 'Marketing lead, retail brand',
  },
]

export function Reviews() {
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 pt-14 pb-16 md:px-12">
      <SectionHeading>What clients say</SectionHeading>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.who} className="flex flex-col gap-4 rounded-xl bg-card p-7">
            <blockquote className="flex-1 text-lg leading-[1.45] text-pretty">“{r.quote}”</blockquote>
            <figcaption className="text-sm font-semibold text-muted-foreground">{r.who}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
