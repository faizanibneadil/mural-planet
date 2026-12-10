import Link from 'next/link'

const pages = [
  { href: '/work', title: 'Work', text: 'Browse murals we have painted.' },
  { href: '/services', title: 'Services', text: 'Every kind of wall we paint.' },
  { href: '/about', title: 'About', text: 'Meet the studio and the team.' },
  { href: '/contact', title: 'Contact', text: 'Get a free quote for your wall.' },
]

export function PopularPages() {
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col gap-5 px-5 pb-16 md:px-12">
      <h2 className="text-[28px]">Popular pages</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="group flex flex-col gap-1.5 rounded-3xl bg-card px-6 py-[22px] text-card-foreground"
          >
            <span className="font-heading text-[21px] font-bold">
              {page.title}{' '}
              <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
            <span className="text-sm text-subtle-foreground">{page.text}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
