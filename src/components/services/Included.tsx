const items = [
  'Free site visit anywhere in Karachi',
  'Design sketch you approve before we paint',
  'Weather-proof paint and anti-fade varnish',
  'Final photos for your socials',
]

export function Included() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-12">
      <div className="grid grid-cols-1 items-center gap-8 rounded-[2rem] bg-accent-soft px-6 py-10 md:px-12 md:py-11 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12">
        <h2 className="text-3xl md:text-[38px]">Included in every project</h2>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-[18px] sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base">
              <span
                aria-hidden="true"
                className="grid size-8 flex-none place-items-center rounded-full bg-accent font-heading text-[15px] font-bold text-accent-foreground"
              >
                ✓
              </span>
              <span className="pt-1">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
