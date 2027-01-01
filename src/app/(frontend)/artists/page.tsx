import { ArtistForm } from '@/components/artists/ArtistForm'
import { WhoCanApply } from '@/components/artists/WhoCanApply'
import { WhyJoin } from '@/components/artists/WhyJoin'
import { CtaBand } from '@/components/site/CtaBand'
import { Faq } from '@/components/site/Faq'
import { Arrow } from '@/components/site/icons'
import { Photo } from '@/components/site/Photo'
import { Steps } from '@/components/site/Steps'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import mural from '../../../../public/16.jpeg'

export const metadata = {
  title: 'Mural Planet · Register as an artist',
  description: 'Join the Mural Planet artist network and get matched to paid mural projects across Karachi.',
}

// [X] and [YOUR PAYMENT TERMS] are placeholders until the real terms are ready
const steps = [
  { title: 'Apply online', text: 'Fill in the form below with your details and work samples.' },
  { title: 'Portfolio review', text: 'Our team reviews your work within [X] working days.' },
  { title: 'Short call or trial sketch', text: 'We talk through your style and may ask for a quick sketch.' },
  { title: 'Join the network', text: 'You are added to our artist list and onboarded.' },
  { title: 'Get matched', text: 'We offer you projects that fit your skills and availability.' },
]

const questions = [
  {
    q: 'Do I need my own paint and tools?',
    a: 'No. Paint and materials for each project are arranged by Mural Planet. Bring your own brushes if you prefer them.',
  },
  {
    q: 'How are artists paid?',
    a: '[YOUR PAYMENT TERMS: for example, a fixed fee per project or per square foot, paid on completion.]',
  },
  {
    q: 'Can I apply as a crew?',
    a: 'Yes. Apply once for the crew and list the team members in the short bio.',
  },
  {
    q: 'Will my name be credited?',
    a: 'Yes. Finished walls are credited to the artists who painted them on our website and social media.',
  },
]

export default function ArtistsPage() {
  return (
    <>
      <section className="hero wrap grid grid-cols-1 items-center gap-12 pt-[clamp(56px,7vw,96px)] pb-[72px] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6">
          <h1 data-tag="Join the crew!" className="in max-w-[12ch] text-[clamp(3.25rem,6.4vw,6.5rem)] leading-[.96]">
            Paint Karachi&apos;s walls with us.
          </h1>
          <p className="in in-2 max-w-[46ch]">
            Join the Mural Planet artist network and get matched to paid mural projects for restaurants, schools, hotels
            and brands.
          </p>
          <div className="in in-3">
            <a href="#apply" className={cn(buttonVariants())}>
              Apply as an artist <Arrow />
            </a>
          </div>
        </div>
        <Photo
          image={mural}
          alt="Colourful mural of plants and leaves beside a window"
          className="reveal-zoom aspect-4/5 rounded-[40px]"
          sizes="(min-width: 1280px) 520px, (min-width: 821px) 43vw, 92vw"
          priority
        />
      </section>
      <WhyJoin />
      <WhoCanApply />
      <section className="wrap flex flex-col gap-11 py-24">
        <h2 className="reveal">How registration works</h2>
        <Steps steps={steps} line />
      </section>
      <ArtistForm />
      <Faq title="Questions artists ask" items={questions} />
      <CtaBand
        title="Questions before you apply?"
        text="Message us on WhatsApp and our team will answer before you send your application."
        label="WhatsApp us"
      />
    </>
  )
}
