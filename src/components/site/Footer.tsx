import Image from 'next/image'
import Link from 'next/link'
import { email, hours, phone, social, studio } from '@/components/site/contact-details'
import { WhatsAppIcon } from '@/components/site/icons'
import logo from '../../../public/logo.png'

const pages = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/artists', label: 'Join as an artist' },
]

const services = [
  'Indoor murals',
  'Outdoor walls',
  '3D illusion art',
  'Logo and branding walls',
  'Graffiti and street art',
  'Kids room murals',
]

const link = 'hover:text-primary-foreground hover:underline'

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="font-semibold text-primary-foreground">{title}</span>
      {children}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="drips bg-primary text-[15px] text-primary-muted [--drips-x:80px]">
      <div className="reveal-fade wrap grid grid-cols-2 gap-10 pt-16 pb-8 sm:grid-cols-3 md:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
        <div className="col-span-full flex flex-col gap-4 md:col-span-1">
          <Image
            src={logo}
            alt="Mural Planet"
            className="-mt-3.5 -mb-1.5 -ml-2.5 size-[104px] object-contain"
            sizes="104px"
          />
          <p className="max-w-[300px]">Hand-painted murals for businesses, schools and public spaces across Karachi.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-semibold text-primary-foreground hover:underline"
          >
            <WhatsAppIcon className="size-[18px]" />
            WhatsApp us →
          </Link>
        </div>
        <Column title="Pages">
          {pages.map((p) => (
            <Link key={p.href} href={p.href} className={link}>
              {p.label}
            </Link>
          ))}
        </Column>
        <Column title="Services">
          {services.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </Column>
        <Column title="Contact">
          {[phone, email, social, studio].map((c) => (
            <span key={c}>{c}</span>
          ))}
        </Column>
        <div className="col-span-full flex flex-wrap gap-3 border-t border-primary-border pt-6 text-[#a3aec0]">
          <span>© 2026 Mural Planet</span>
          <span>
            Built by{' '}
            <a href="https://devslix.com" className={link}>
              DevSlix
            </a>
          </span>
          <span className="ml-auto">{hours}</span>
        </div>
      </div>
    </footer>
  )
}
