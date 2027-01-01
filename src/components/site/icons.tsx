import { cn } from '@/lib/utils'

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={cn('shrink-0', className)}>
      <path
        d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.7 7.3c.2-.4.4-.4.7-.4h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.3.6 1.4 2 3 2.6.3.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.3-.7 1.7-.6.5-1.7.7-3 .2-1.6-.6-3.4-2-4.6-3.8-.9-1.3-1.2-2.6-.9-3.5z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Slides right when the button or `group/link` around it is hovered. */
export function Arrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-block transition-transform duration-200 ease-brand group-hover/button:translate-x-[5px] group-hover/link:translate-x-[5px]',
        className,
      )}
    >
      →
    </span>
  )
}

export function Check({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-full bg-accent font-bold text-accent-foreground',
        className,
      )}
    >
      ✓
    </span>
  )
}
