import { Check } from '@/components/site/icons'

const items = [
  { title: 'Based in Karachi', text: 'Or able to travel to sites across the city on your own.' },
  {
    title: 'A portfolio of your work',
    text: 'At least 3 walls, murals or large artworks you painted yourself, with photos.',
  },
  { title: 'Comfortable on site', text: 'Able to work on ladders or scaffolding, indoors and outdoors.' },
  { title: 'Available for full days', text: 'Most projects need 3 to 7 working days on site.' },
  { title: '18 or older', text: 'With a valid CNIC for verification when you join.' },
  { title: 'Reachable on WhatsApp', text: 'We share briefs, sketches and schedules there.' },
]

export function WhoCanApply() {
  return (
    <section className="drips bg-primary text-primary-foreground">
      <div className="wrap grid grid-cols-1 items-start gap-14 py-24 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.3fr)]">
        <div className="reveal flex flex-col gap-4">
          <h2>Who can apply</h2>
          <p className="text-primary-muted">
            These are the basics we look for. Talent matters more than a degree, so self-taught artists are welcome.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-x-8 border-b border-primary-border sm:grid-cols-2">
          {items.map((item, i) => (
            <li key={item.title} className={`reveal rv-d${i % 2} flex items-start gap-4 border-t border-primary-border py-5`}>
              <Check />
              <span className="flex flex-col gap-0.5">
                <span className="font-bold">{item.title}</span>
                <span className="text-paper">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
