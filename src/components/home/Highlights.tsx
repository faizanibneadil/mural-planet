import { Bento, BentoBig, BentoCard, BentoCopy, BentoPhoto } from '@/components/site/Bento'
import { cn } from '@/lib/utils'
import cafe from '../../../public/3.jpeg'

const drips = [
  'left-[8%] h-[58px] w-[22px]',
  'left-[22%] h-[34px] w-3.5',
  'left-[58%] h-[74px] w-[26px]',
  'left-[78%] h-7 w-3',
  'left-[90%] h-[46px] w-[18px]',
]

const swatches = [
  { name: 'Sunset', colour: '#fb8305', rotate: '-6deg' },
  { name: 'Midnight', colour: '#001435', rotate: '-2deg' },
  { name: 'Marigold', colour: '#ffcb00', rotate: '3deg' },
  { name: 'Brick', colour: '#e4572e', rotate: '-4deg' },
  { name: 'Teal', colour: '#2a9d8f', rotate: '2deg' },
  { name: 'Sand', colour: '#f4a261', rotate: '-3deg' },
  { name: 'Deep sea', colour: '#264653', rotate: '4deg' },
  { name: 'Sage', colour: '#8ab17d', rotate: '-1deg' },
]

function SketchNote() {
  return (
    <div
      aria-hidden="true"
      className="reveal-left rv-d2 absolute top-7 left-7 z-2 flex w-[200px] -rotate-[5deg] flex-col gap-2.5 rounded-[18px] bg-paper p-3 shadow-[0_18px_40px_rgb(0_20_53/22%)] max-md:origin-bottom-left max-md:scale-80"
    >
      <svg viewBox="0 0 176 104" width="176" height="104" className="rounded-[10px] bg-white">
        <path
          d="M10 84C34 52 52 40 74 58s38 10 52-14 34-20 40-6"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="132" cy="28" r="12" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
        <path d="M10 92h156" stroke="var(--primary-muted)" strokeWidth="2" />
        <path
          d="M26 70c6-10 14-12 20-4"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex items-center gap-2 text-[15px] font-semibold">
        <span className="grid size-5 place-items-center rounded-full bg-[#2a9d8f] text-xs text-white">✓</span>
        Sketch approved
      </span>
    </div>
  )
}

function MeasuredWall() {
  return (
    <div aria-hidden="true" className="art absolute inset-x-7 top-11">
      <svg viewBox="0 0 260 150" width="100%" className="max-h-40 overflow-visible">
        <rect x="18" y="20" width="200" height="104" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
        <path
          d="M18 92c40-30 70-40 104-18s60 8 96-24"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M18 8v-6M218 8v-6M18 5h200" stroke="var(--primary)" strokeWidth="1.5" />
        <text x="118" y="0" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--primary)">
          12 ft
        </text>
        <path d="M232 20h6M232 124h6M235 20v104" stroke="var(--primary)" strokeWidth="1.5" />
        <text x="248" y="76" fontSize="12" fontWeight="700" fill="var(--primary)">
          9 ft
        </text>
      </svg>
    </div>
  )
}

export function Highlights() {
  return (
    <section className="wrap pb-[88px]">
      <Bento>
        <BentoCard className="reveal-zoom bg-card md:col-span-2 md:col-start-2 md:row-span-2 md:row-start-1">
          <BentoPhoto
            image={cafe}
            alt="Cafe wall covered in chalk-style coffee drawings and a city skyline"
            sizes="(min-width: 1280px) 780px, (min-width: 821px) 62vw, 100vw"
          >
            <SketchNote />
          </BentoPhoto>
          <BentoCopy title="From sketch to wall.">
            A seaside cafe in Clifton, approved on paper, then painted in five days.
          </BentoCopy>
        </BentoCard>

        <BentoCard className="reveal rv-d1 justify-between bg-primary text-primary-muted md:col-start-1 md:row-start-1">
          <div className="flex flex-col gap-1.5">
            <span>From site visit to sketch in</span>
            <span className="text-[72px] leading-[.95] font-extrabold tracking-[-0.045em] whitespace-nowrap text-primary-foreground">
              48 hrs
            </span>
          </div>
          <div aria-hidden="true" className="flex flex-col gap-2.5">
            <div className="relative h-1.5 overflow-hidden rounded-md bg-primary-border">
              <span className="fill absolute inset-0 rounded-md bg-accent" />
            </div>
            <div className="flex justify-between text-sm leading-[1.6]">
              <span>Visit</span>
              <span>Sketch</span>
              <span>Quote</span>
            </div>
          </div>
        </BentoCard>

        <BentoCard className="reveal rv-d2 bg-accent pt-24 md:col-start-1 md:row-start-2">
          {drips.map((d) => (
            <span key={d} aria-hidden="true" className={cn('drip absolute top-0 rounded-b-full bg-primary', d)} />
          ))}
          <BentoBig>Hand-painted on site. Never printed.</BentoBig>
        </BentoCard>

        <BentoCard className="reveal rv-d1 min-h-[300px] bg-card">
          <MeasuredWall />
          <BentoCopy title="Measured to the inch.">Free site visit anywhere in Karachi.</BentoCopy>
        </BentoCard>

        <BentoCard className="reveal rv-d2 min-h-[300px] bg-paper md:col-span-2">
          <div aria-hidden="true" className="reveal-right rv-d2 absolute top-[30px] left-7 flex w-max">
            {swatches.map((s) => (
              <div
                key={s.name}
                style={{ rotate: s.rotate }}
                className="art -mr-[18px] flex h-[168px] w-[118px] flex-col gap-2 rounded-[14px] bg-white p-2 shadow-[0_8px_20px_rgb(0_20_53/16%)]"
              >
                <span style={{ background: s.colour }} className="flex-1 rounded-lg" />
                <span className="px-0.5 text-[13px] font-semibold">{s.name}</span>
              </div>
            ))}
          </div>
          <BentoCopy title="Any palette.">Every wall is mixed to match your brand colours.</BentoCopy>
        </BentoCard>
      </Bento>
    </section>
  )
}
