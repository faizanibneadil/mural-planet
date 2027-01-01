import Image, { type StaticImageData } from 'next/image'
import { cn } from '@/lib/utils'

/** Rounded picture tile that zooms a touch on hover. Set the shape with an aspect class. */
export function Photo({
  image,
  alt,
  sizes,
  className,
  priority,
}: {
  image: StaticImageData
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  return (
    <div className={cn('group/photo relative overflow-hidden rounded-[28px] bg-card', className)}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 ease-brand group-hover/link:scale-[1.035] group-hover/photo:scale-[1.035]"
      />
    </div>
  )
}

/** Labelled empty tile, until the real picture is ready. */
export function PhotoPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={cn(
        'grid place-items-center rounded-[28px] bg-card text-center text-[15px] font-semibold text-muted-foreground',
        className,
      )}
    >
      {label}
    </div>
  )
}
