import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import logo from '../../../public/logo.png'

const pages = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

const services = [
  'Indoor murals',
  'Outdoor walls',
  '3D illusion art',
  'Logo & branding walls',
  'Graffiti & street art',
  'Kids room murals',
]

const contact = ['+92 3XX XXXXXXX', 'hello@muralplanet.pk', 'Instagram · Facebook', 'Karachi, Sindh']

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return <span className="font-heading text-lg font-bold text-primary-foreground">{children}</span>
}

export function Footer() {
  return (
    <footer className="bg-primary text-[15px] text-primary-muted">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-3 md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] md:px-12">
        <div className="flex flex-col gap-3.5 sm:col-span-3 md:col-span-1">
          <Image src={logo} alt="Mural Planet" className="-mt-3 -mb-2 -ml-2 size-24 object-contain" />
          <span className="max-w-[300px]">
            Hand-painted murals for businesses, schools and public spaces across Karachi.
          </span>
          <Link
            href="/contact"
            className={cn(buttonVariants(), 'self-start border-primary-foreground hover:bg-primary-foreground/15')}
          >
            WhatsApp us
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <ColumnTitle>Pages</ColumnTitle>
          {pages.map((p) => (
            <Link key={p.href} href={p.href} className="hover:text-primary-foreground hover:underline">
              {p.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <ColumnTitle>Services</ColumnTitle>
          {services.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <ColumnTitle>Contact</ColumnTitle>
          {contact.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-primary-muted/20 pt-5 text-sm text-primary-muted/70 sm:col-span-3 md:col-span-4">
          <span>© 2026 Mural Planet</span>
          <span>
            Built by{' '}
            <a href="https://devslix.com" className="hover:text-primary-foreground hover:underline">
              DevSlix
            </a>
          </span>
          <span className="md:ml-auto">Mon–Sat, 10am–7pm</span>
        </div>
      </div>
    </footer>
  )
}
