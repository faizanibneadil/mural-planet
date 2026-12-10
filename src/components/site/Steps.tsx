import { cn } from '@/lib/utils'

export type Step = { title: string; text: string }

export function Steps({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <div className={cn('grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {steps.map((s, i) => (
        <div key={s.title} className="flex flex-col gap-2">
          <span className="grid size-12 place-items-center rounded-full bg-accent font-heading text-xl font-bold text-accent-foreground">
            {i + 1}
          </span>
          <span className="font-heading text-xl font-bold">{s.title}</span>
          <span className="text-[15px] text-foreground/85">{s.text}</span>
        </div>
      ))}
    </div>
  )
}
