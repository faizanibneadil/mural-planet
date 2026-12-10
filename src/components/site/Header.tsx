'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import logo from '../../../public/logo.png'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname()
  return (
    <div className={className}>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          aria-current={pathname === l.href ? 'page' : undefined}
          className="border-b-[3px] border-transparent py-1 hover:border-accent aria-[current=page]:border-accent"
        >
          {l.label}
        </Link>
      ))}
    </div>
  )
}

export function Header() {
  const pathname = usePathname()
  return (
    <header className="mx-auto flex max-w-[1280px] items-center gap-7 px-5 py-[18px] md:px-12">
      <Link href="/" aria-label="Mural Planet home">
        <Image src={logo} alt="Mural Planet" className="-my-[18px] size-20 object-contain md:size-28" priority />
      </Link>
      <NavLinks className="ml-auto hidden gap-[26px] text-[15px] font-semibold md:flex" />
      <Link href="/contact" className={cn(buttonVariants(), 'hidden md:inline-flex')}>
        WhatsApp us
      </Link>
      {/* key: a new page remounts the menu, so it closes after a link is tapped */}
      <details key={pathname} className="relative ml-auto md:hidden">
        <summary className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'list-none')}>Menu</summary>
        <div className="absolute right-0 z-10 mt-2 flex w-48 flex-col gap-3 rounded-xl bg-card p-5 shadow-lg">
          <NavLinks className="flex flex-col gap-2 text-[15px] font-semibold" />
          <Link href="/contact" className={cn(buttonVariants())}>
            WhatsApp us
          </Link>
        </div>
      </details>
    </header>
  )
}
