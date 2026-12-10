import { cn } from '@/lib/utils'

export function SectionHeading({ className, ...props }: React.ComponentProps<'h2'>) {
  return <h2 className={cn('text-3xl md:text-[40px]', className)} {...props} />
}
