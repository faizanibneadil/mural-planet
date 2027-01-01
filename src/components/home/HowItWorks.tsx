import { Steps } from '@/components/site/Steps'

const steps = [
  { title: 'Share your wall', text: 'Send photos and rough measurements on WhatsApp.' },
  { title: 'Get a design', text: 'We sketch a concept and quote within 48 hours.' },
  { title: 'We paint', text: 'Our team paints on site, usually in under a week.' },
  { title: 'Unveil', text: 'Varnish, touch-ups and photos for your socials.' },
]

export function HowItWorks() {
  return (
    <section className="wrap pb-24">
      <div className="reveal-zoom flex flex-col gap-10 rounded-[40px] bg-paper p-[clamp(36px,5vw,64px)]">
        <h2 className="reveal">How a mural comes together</h2>
        <Steps steps={steps} />
      </div>
    </section>
  )
}
