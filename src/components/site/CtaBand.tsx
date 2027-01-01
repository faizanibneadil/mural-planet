import Link from 'next/link'
import { Arrow, WhatsAppIcon } from '@/components/site/icons'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CtaBand({
  title,
  text,
  label = 'WhatsApp a photo',
  href = '/contact',
  whatsapp = true,
}: {
  title: string
  text: string
  label?: string
  href?: string
  whatsapp?: boolean
}) {
  return (
    <section className="wrap pt-6 pb-[72px]">
      <div className="reveal-zoom spray relative flex flex-wrap items-end gap-8 overflow-hidden rounded-[40px] bg-accent p-[clamp(40px,6vw,80px)]">
        <span
          aria-hidden="true"
          className="drift absolute -top-[120px] -right-20 size-[360px] rounded-full bg-background opacity-55"
        />
        <div className="relative flex flex-[1_1_460px] flex-col gap-3.5">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link href={href} className={cn(buttonVariants(), 'relative z-1')}>
          {whatsapp && <WhatsAppIcon />}
          {label}
          <Arrow />
        </Link>
      </div>
    </section>
  )
}
