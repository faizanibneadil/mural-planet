import { SectionHeading } from '@/components/site/SectionHeading'

export function Story() {
  return (
    <section className="bg-card">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 py-16 md:px-12 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12">
        <SectionHeading>Our story</SectionHeading>
        <div className="flex max-w-[720px] flex-col gap-4 text-[17px] leading-[1.6]">
          <p>
            Mural Planet started with a simple idea: the walls of a city should be worth looking at. What began as a few
            commissions for friends&apos; cafes has grown into a studio that paints for restaurants, schools, hotels,
            brands and neighbourhoods across Karachi.
          </p>
          <p>
            Every project still starts the same way — with a visit to the wall, a conversation about the people who will
            see it, and a sketch you approve before we paint.
          </p>
        </div>
      </div>
    </section>
  )
}
