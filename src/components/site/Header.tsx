'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { WhatsAppIcon } from '@/components/site/icons'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import logo from '../../../public/logo.png'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const pathname = usePathname()
  return (
    <header className="site-head sticky top-0 z-20 bg-background">
      <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-5 py-2.5">
        <Link href="/" aria-label="Mural Planet home" className="-my-3.5">
          <Image src={logo} alt="Mural Planet" className="size-20 object-contain md:size-[124px]" sizes="124px" priority />
        </Link>
        <nav
          aria-label="Main"
          className="order-3 flex w-full gap-4 overflow-x-auto pb-1 min-[401px]:gap-[22px] md:order-none md:ml-auto md:w-auto md:gap-[34px] md:overflow-visible md:pb-0"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? 'page' : undefined}
              className="relative py-1.5 text-[15px] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-[3px] after:bg-accent after:transition-transform after:duration-200 after:ease-brand hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className={cn(buttonVariants({ size: 'sm' }), 'max-md:ml-auto')}>
          <WhatsAppIcon />
          WhatsApp us
        </Link>
      </div>
    </header>
  )
}
