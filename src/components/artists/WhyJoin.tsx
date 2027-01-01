import Image from 'next/image'
import { Bento, BentoBig, BentoCard, BentoCopy } from '@/components/site/Bento'
import wall1 from '../../../public/10.jpeg'
import wall2 from '../../../public/13.jpeg'
import wall3 from '../../../public/21.jpeg'
import wall4 from '../../../public/9.jpeg'

const prints = [
  { image: wall1, caption: 'Painted by you', rotate: '-4deg' },
  { image: wall2, caption: 'Credited on Instagram', rotate: '3deg' },
  { image: wall3, caption: 'Added to your profile', rotate: '-2deg' },
  { image: wall4, caption: 'Shared with clients', rotate: '4deg' },
]

const chip = 'rounded-full bg-card px-2.5 py-[5px]'
const pill = 'rounded-full px-[18px] py-2.5 text-[15px] font-semibold whitespace-nowrap'

// A picture of a project offer, not a working one
function ProjectOffer() {
  return (
    <div aria-hidden="true" className="relative mt-2 w-[min(100%,430px)]">
      <div className="absolute inset-[12px_-12px_-12px_12px] rotate-3 rounded-[22px] bg-accent" />
      <div className="art reveal-left rv-d1 relative flex flex-col gap-2.5 rounded-[22px] bg-paper px-[22px] py-5 shadow-[0_14px_34px_rgb(0_20_53/18%)]">
        <span className="flex items-center gap-2.5 text-sm leading-[1.6] text-muted-foreground">
          <span className="size-2.5 rounded-full bg-accent" />
          New project for you
          <span className="ml-auto">now</span>
        </span>
        <span className="text-xl leading-[1.6] font-bold tracking-[-0.01em]">Feature wall, cafe in DHA</span>
        <span className="flex flex-wrap gap-2 text-sm leading-[1.6] font-semibold">
          <span className={chip}>4 days on site</span>
          <span className={chip}>Materials provided</span>
        </span>
        <span className="mt-1 flex flex-wrap gap-2.5">
          <span className={`${pill} bg-primary text-primary-foreground`}>Accept project</span>
          <span className={`${pill} border-[1.5px] border-primary`}>View brief</span>
        </span>
      </div>
    </div>
  )
}

function PaintBucket() {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 170" width="170" height="180" className="art pop absolute top-4 right-[18px]">
      <path d="M34 52h92l-9 82a10 10 0 0 1-10 9H53a10 10 0 0 1-10-9Z" fill="var(--primary)" />
      <path
        d="M34 52c-2 22 10 26 10 44 0 12 12 12 12 0V78c0-8 12-8 12 0v34c0 12 12 12 12 0V66"
        fill="var(--background)"
      />
      <ellipse cx="80" cy="52" rx="46" ry="12" fill="var(--background)" />
      <path d="M34 52c0-34 92-34 92 0" fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
      <path d="M118 20l26-14 6 10-26 14Z" fill="var(--paper)" />
      <path d="M118 20l-8 18 14-8Z" fill="var(--primary)" />
    </svg>
  )
}

export function WhyJoin() {
  return (
    <section className="wrap flex flex-col gap-11 pb-24">
      <h2 className="reveal">Why join Mural Planet</h2>
      <Bento>
        <BentoCard className="reveal-zoom min-h-[360px] justify-between bg-card md:col-span-2">
          <ProjectOffer />
          <BentoCopy title="Paid projects, steadily.">
            We match you to walls that fit your style and schedule.
          </BentoCopy>
        </BentoCard>

        <BentoCard className="reveal rv-d1 bg-primary">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            width="230"
            height="230"
            fill="none"
            stroke="var(--accent)"
            className="art absolute -top-[70px] -right-[70px]"
          >
            <circle cx="100" cy="100" r="40" strokeWidth="14" />
            <circle cx="100" cy="100" r="74" strokeWidth="6" opacity=".45" />
          </svg>
          <BentoBig className="text-primary-foreground">We handle the client, the brief and the payment.</BentoBig>
        </BentoCard>

        <BentoCard className="reveal min-h-80 bg-accent">
          <PaintBucket />
          <BentoCopy title="Materials arranged.">
            <span className="text-[#1f2a45]">Paint, tools and site access for every project.</span>
          </BentoCopy>
        </BentoCard>

        <BentoCard className="reveal rv-d1 min-h-80 bg-paper md:col-span-2">
          <div aria-hidden="true" className="reveal-right rv-d2 absolute top-[26px] left-7 flex w-max gap-[18px]">
            {prints.map((p) => (
              <div
                key={p.caption}
                style={{ rotate: p.rotate }}
                className="art flex flex-col gap-2 rounded-xl bg-white p-2.5 pb-3 shadow-[0_10px_24px_rgb(0_20_53/16%)]"
              >
                <Image src={p.image} alt="" sizes="150px" className="h-[130px] w-[150px] rounded-md object-cover" />
                <span className="text-[13px] font-semibold">{p.caption}</span>
              </div>
            ))}
          </div>
          <BentoCopy title="Grow your portfolio.">Every wall is photographed and credited to you.</BentoCopy>
        </BentoCard>
      </Bento>
    </section>
  )
}
