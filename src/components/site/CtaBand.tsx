import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type CtaButton = { label: string; href: string }

export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: string
  text: string
  primary: CtaButton
  secondary?: CtaButton
}) {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-12 md:px-12">
      <div className="flex flex-col gap-6 rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground md:flex-row md:items-center md:px-12 md:py-11">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-3xl md:text-[38px]">{title}</h2>
          <p className="text-base text-primary-muted">{text}</p>
        </div>
        <div className="flex flex-wrap gap-2.5 md:ml-auto md:flex-nowrap">
          <Link
            href={primary.href}
            className={cn(
              buttonVariants({ size: 'lg' }),
              'border-primary-foreground hover:bg-primary-foreground/15',
            )}
          >
            {primary.label}
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className={cn(
                buttonVariants({ size: 'lg', variant: 'outline' }),
                'border-primary-foreground text-primary-foreground hover:bg-primary-foreground/15',
              )}
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
