import { Bento, BentoBig, BentoCard, BentoCopy, BentoPhoto } from '@/components/site/Bento'
import indoor from '../../../public/4.jpeg'
import kids from '../../../public/18.jpeg'

const badge = 'absolute top-5 rounded-full px-3 py-1.5 text-sm leading-[1.6] font-semibold'

const specks = [
  { left: '70%', top: '12%', size: 10, opacity: 0.5 },
  { left: '76%', top: '20%', size: 6, opacity: 0.35 },
  { left: '82%', top: '9%', size: 14, opacity: 0.6 },
  { left: '88%', top: '26%', size: 8, opacity: 0.4 },
  { left: '64%', top: '30%', size: 5, opacity: 0.3 },
  { left: '92%', top: '14%', size: 6, opacity: 0.45 },
]

const brandColours = ['#001435', '#FB8305', '#FFCB00']

function BeforeAfter() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="absolute inset-y-0 left-0 w-[72%] bg-primary/14" />
      <span className="absolute inset-y-0 left-[72%] -ml-[1.5px] w-[3px] bg-paper" />
      <span className="pop absolute top-1/2 left-[72%] z-2 -mt-6 -ml-6 grid size-12 place-items-center rounded-full bg-paper font-bold shadow-[0_18px_40px_rgb(0_20_53/22%)] max-md:scale-80">
        ↔
      </span>
      <span className={`${badge} left-5 bg-primary text-primary-foreground`}>Before</span>
      <span className={`${badge} right-5 bg-paper`}>After</span>
    </div>
  )
}

function Sun() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      width="190"
      height="190"
      fill="var(--accent)"
      className="art absolute -top-[72px] -right-[72px]"
    >
      <circle cx="100" cy="100" r="46" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x="96" y="14" width="8" height="26" rx="4" transform={`rotate(${i * 30} 100 100)`} />
      ))}
    </svg>
  )
}

function Cubes() {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 170" width="210" height="178" className="art pop absolute top-5 right-4">
      {['translate(0 92)', 'translate(40 46)', 'translate(80 0)'].map((t) => (
        <g key={t} transform={t}>
          <path d="M20 28 60 5l40 23-40 23Z" fill="var(--background)" />
          <path d="M20 28v23l40 23V51Z" fill="var(--accent)" />
          <path d="M100 28v23L60 74V51Z" fill="var(--primary)" />
        </g>
      ))}
    </svg>
  )
}

function BrandCard() {
  return (
    <div
      aria-hidden="true"
      className="art reveal-left rv-d2 flex w-[min(100%,250px)] flex-col gap-2.5 rounded-[20px] bg-paper p-3.5 shadow-[0_10px_26px_rgb(0_20_53/14%)]"
    >
      <span className="flex items-center justify-between text-sm leading-[1.6] font-semibold">
        Your brand
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round">
          <path d="m14 4 6 6-9 9H5v-6z" />
          <path d="m12 6 6 6" />
        </svg>
      </span>
      <span className="grid grid-cols-[2fr_1fr_1fr] gap-1.5 text-xs leading-[1.6] font-semibold text-muted-foreground tabular-nums">
        {brandColours.map((c) => (
          <span key={c} style={{ background: c }} className="h-[60px] rounded-[10px]" />
        ))}
        {brandColours.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </span>
    </div>
  )
}

export function ServiceCards() {
  return (
    <section className="wrap pb-24">
      <Bento>
        <BentoCard className="reveal-zoom min-h-[380px] bg-card md:col-span-2">
          <BentoPhoto
            image={indoor}
            alt="Coffee shop interior with a black and white skyline mural"
            sizes="(min-width: 1280px) 780px, (min-width: 821px) 62vw, 100vw"
          >
            <BeforeAfter />
          </BentoPhoto>
          <BentoCopy title="Indoor murals.">
            Dining rooms, lobbies, offices and classrooms, designed around how each room is used.
          </BentoCopy>
        </BentoCard>

        <BentoCard className="reveal rv-d1 bg-primary">
          <Sun />
          <div className="relative flex flex-col gap-3">
            <BentoBig className="text-primary-foreground">Outdoor walls, built for Karachi summers.</BentoBig>
            <p className="max-w-[38ch] leading-[1.45] text-primary-muted">Weather-proof paint with anti-fade varnish.</p>
          </div>
        </BentoCard>

        <BentoCard className="reveal min-h-80 bg-paper">
          <Cubes />
          <BentoCopy title="3D illusion art.">Selfie walls built around one viewing point.</BentoCopy>
        </BentoCard>

        <BentoCard className="reveal rv-d1 min-h-80 justify-between bg-card">
          <BrandCard />
          <BentoCopy title="Logo and branding walls.">
            Your identity, painted at scale in your exact colours.
          </BentoCopy>
        </BentoCard>

        <BentoCard className="reveal rv-d2 bg-card md:row-span-2">
          <BentoPhoto
            image={kids}
            alt="Playroom with bright splashes of colour across the walls and door"
            sizes="(min-width: 1280px) 380px, (min-width: 821px) 31vw, 100vw"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pop absolute top-[22px] right-[22px] z-2 size-16 rotate-12 max-md:scale-80"
            >
              <path
                d="M12 2l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 16.8 5.9 20.2l1.5-6.7L2.3 8.9l6.8-.7z"
                fill="var(--accent)"
                stroke="var(--paper)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span
              aria-hidden="true"
              className="absolute top-[110px] left-[22px] z-2 -rotate-6 rounded-full bg-paper px-3.5 py-2 text-sm leading-[1.6] font-bold shadow-[0_18px_40px_rgb(0_20_53/22%)] max-md:origin-bottom-left max-md:scale-80"
            >
              Low-odour paint
            </span>
          </BentoPhoto>
          <BentoCopy title="Kids room murals.">Playrooms, nurseries and school spaces in safe paint.</BentoCopy>
        </BentoCard>

        <BentoCard className="reveal justify-between bg-accent md:col-span-2">
          <span
            aria-hidden="true"
            className="art relative text-[clamp(3.5rem,8vw,7.5rem)] leading-[.9] font-extrabold tracking-[-0.05em] whitespace-nowrap [text-shadow:6px_6px_0_var(--background),12px_12px_0_rgb(0_20_53/18%)]"
          >
            Say it loud.
          </span>
          {specks.map((s) => (
            <span
              key={s.left}
              aria-hidden="true"
              style={{ left: s.left, top: s.top, width: s.size, height: s.size, opacity: s.opacity }}
              className="absolute rounded-full bg-primary"
            />
          ))}
          <BentoCopy title="Graffiti and street art.">
            <span className="text-[#1f2a45]">Bold lettering and colour for gyms, campuses and youthful spaces.</span>
          </BentoCopy>
        </BentoCard>
      </Bento>
    </section>
  )
}
