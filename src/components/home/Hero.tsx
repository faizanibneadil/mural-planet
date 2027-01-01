import Image from 'next/image'
import Link from 'next/link'
import { Arrow } from '@/components/site/icons'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import wall from '../../../public/12.jpeg'

export function Hero() {
  return (
    <section className="hero wrap flex flex-col items-center gap-7 pt-[clamp(56px,8vw,112px)] pb-12 text-center">
      <h1 data-tag="" className="max-w-[11.5ch] text-[clamp(3.5rem,7.6vw,7.75rem)] leading-[.96]">
        <span className="in inline-block">Walls that</span>{' '}
        <span className="in in-2 inline-block">
          bring{' '}
          <span className="pop relative inline-block h-[.8em] w-[1.6em] overflow-hidden rounded-full align-[-.04em]">
            <Image src={wall} alt="" fill sizes="200px" className="object-cover" priority />
          </span>
        </span>{' '}
        <span className="in in-3 relative inline-block">
          people
          <svg
            aria-hidden="true"
            viewBox="0 0 300 24"
            preserveAspectRatio="none"
            className="draw absolute -bottom-[.12em] left-[-2%] h-[.22em] w-[104%] overflow-visible"
          >
            <path
              d="M4 16 C 60 6, 140 4, 296 10"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>
        </span>{' '}
        <span className="in in-3 inline-block">in.</span>
      </h1>
      <p className="in in-4 max-w-[46ch]">
        Hand-painted murals for restaurants, schools, hotels, brands and public spaces across Karachi.
      </p>
      <div className="in in-4">
        <Link href="/contact" className={cn(buttonVariants())}>
          Get a free quote <Arrow />
        </Link>
      </div>
    </section>
  )
}
