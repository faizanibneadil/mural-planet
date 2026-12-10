import { Tag } from '@/components/site/Tag'

export function BlogHero() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-10 pb-14 md:px-12">
      <div className="flex max-w-[860px] flex-col gap-5">
        <Tag>Blog</Tag>
        <h1 className="text-5xl leading-[1.04] md:text-[62px]">Ideas, guides and wall stories.</h1>
        <p className="max-w-[620px] text-lg text-pretty">
          Practical advice for planning a mural, ideas for your space, and stories from the walls we have painted.
        </p>
      </div>
    </section>
  )
}
