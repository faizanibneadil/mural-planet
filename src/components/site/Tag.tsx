import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function Tag({ className, ...props }: React.ComponentProps<typeof Badge>) {
  return (
    <Badge
      className={cn(
        'rounded-full bg-accent-soft px-2.5 py-[3px] text-[13px] font-normal tracking-[0.02em] normal-case text-accent-soft-foreground',
        className,
      )}
      {...props}
    />
  )
}
