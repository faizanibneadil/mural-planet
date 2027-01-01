import Image, { type StaticImageData } from 'next/image'
import { cn } from '@/lib/utils'

export function Bento({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-4 md:grid-cols-3">{children}</div>
}

export function BentoCard({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'bento-card relative flex min-h-[280px] flex-col justify-end gap-[18px] overflow-hidden rounded-[32px] p-7',
        className,
      )}
      {...props}
    />
  )
}

export function BentoCopy({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <p className="relative max-w-[38ch] leading-[1.45] text-muted-foreground">
      <b className="text-foreground">{title}</b> {children}
    </p>
  )
}

export function BentoBig({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      className={cn('relative text-[clamp(1.9rem,2.9vw,2.6rem)] leading-[1.02] font-extrabold tracking-[-0.035em]', className)}
      {...props}
    />
  )
}

/** Full-bleed photo at the top of a card, stuck on with tape. */
export function BentoPhoto({
  image,
  alt,
  sizes,
  children,
}: {
  image: StaticImageData
  alt: string
  sizes: string
  children?: React.ReactNode
}) {
  return (
    <div className="tape relative -mx-7 -mt-7 min-h-[200px] flex-auto">
      <Image src={image} alt={alt} fill sizes={sizes} className="object-cover" />
      {children}
    </div>
  )
}
