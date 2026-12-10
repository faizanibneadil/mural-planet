import Image from 'next/image'
import { Tag } from '@/components/site/Tag'
import cover from '../../../public/20.jpeg'

export function FeaturedPost() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-16 md:px-12">
      <div className="grid grid-cols-1 items-center gap-6 rounded-[2rem] bg-card p-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-8">
        <Image
          src={cover}
          alt="How to choose the right wall for a mural"
          className="h-[260px] w-full rounded-3xl object-cover md:h-[380px]"
          sizes="(min-width: 768px) 640px, 100vw"
        />
        <div className="flex flex-col gap-3.5 px-2 pb-4 md:py-4 md:pr-6 md:pl-0">
          <Tag className="text-xs">Featured · Guide</Tag>
          <h2 className="text-[28px] leading-[1.15] md:text-[34px]">How to choose the right wall for a mural</h2>
          <p className="text-base text-subtle-foreground">
            Light, foot traffic, surface and sight lines — what to check before you commission a wall, and why it
            matters for the final result.
          </p>
          <span className="text-[15px] font-bold">
            Read article <span aria-hidden="true">→</span>
          </span>
          <span className="text-sm text-muted-foreground">6 min read</span>
        </div>
      </div>
    </section>
  )
}
