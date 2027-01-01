import { Check } from '@/components/site/icons'

const items = [
  'Free site visit anywhere in Karachi',
  'A sketch you approve before we paint',
  'Weather-proof paint and anti-fade varnish',
  'Photos of the finished wall for your socials',
]

export function Included() {
  return (
    <section className="drips bg-primary text-primary-foreground">
      <div className="wrap grid grid-cols-1 items-start gap-14 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 className="reveal">Included in every project</h2>
        <ul className="border-b border-primary-border text-paper">
          {items.map((item, i) => (
            <li
              key={item}
              className={`reveal-right rv-d${i} flex items-center gap-4 border-t border-primary-border py-5`}
            >
              <Check />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
