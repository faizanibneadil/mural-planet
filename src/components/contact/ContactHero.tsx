import { Tag } from '@/components/site/Tag'

export function ContactHero() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-10 pb-14 md:px-12">
      <div className="flex max-w-[764px] flex-col gap-5">
        <Tag>Contact</Tag>
        <h1 className="text-5xl leading-[1.04] md:text-[62px]">Tell us about your wall.</h1>
        <p className="max-w-[620px] text-lg text-pretty">
          Fill in the form or send a photo of the wall on WhatsApp. We reply with ideas and a quote within a day.
        </p>
      </div>
    </section>
  )
}
