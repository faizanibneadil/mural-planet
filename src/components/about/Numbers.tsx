const numbers = [
  { value: '120+', label: 'walls painted' },
  { value: '6', label: 'kinds of space we paint for' },
  { value: '48h', label: 'from site visit to first sketch' },
]

export function Numbers() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-12">
      <div className="grid grid-cols-1 gap-6 rounded-[2rem] bg-accent px-6 py-10 text-accent-foreground sm:grid-cols-3 md:px-12">
        {numbers.map((n) => (
          <div key={n.value} className="flex flex-col">
            <span className="font-heading text-[44px] leading-[1.1] font-bold md:text-[52px]">{n.value}</span>
            <span className="text-base font-semibold">{n.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
