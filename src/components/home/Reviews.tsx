export function Reviews() {
  return (
    <section className="wrap grid grid-cols-1 items-start gap-12 pb-24 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <figure className="reveal-left flex flex-col gap-6">
        <span aria-hidden="true" className="text-[96px] leading-[.6] font-extrabold text-accent">
          “
        </span>
        <blockquote className="text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.15] font-bold tracking-[-0.03em]">
          Guests now ask to sit by the mural. It has become the most photographed corner of the cafe.
        </blockquote>
        <figcaption className="text-muted-foreground">Cafe owner, Clifton</figcaption>
      </figure>
      <div className="flex flex-col border-b">
        <figure className="reveal-right flex flex-col gap-2.5 border-t py-7">
          <blockquote>
            The team worked after school hours and finished the corridor in five days. The children love it.
          </blockquote>
          <figcaption className="text-[15px] text-muted-foreground">Principal, school in Gulshan</figcaption>
        </figure>
        <figure className="reveal-right rv-d1 flex flex-col gap-2.5 border-t py-7">
          <blockquote>
            Our outdoor brand wall has run longer than any billboard we paid for, at a fraction of the cost.
          </blockquote>
          <figcaption className="text-[15px] text-muted-foreground">Marketing lead, retail brand</figcaption>
        </figure>
      </div>
    </section>
  )
}
