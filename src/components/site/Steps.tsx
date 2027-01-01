import { cn } from '@/lib/utils'

type Step = { title: string; text: string }

/** Numbered steps. With `line`, a rule joins the numbers and only the first one is orange. */
export function Steps({ steps, line }: { steps: Step[]; line?: boolean }) {
  return (
    <div className="relative">
      {line && (
        <span aria-hidden="true" className="absolute top-[27px] right-[10%] left-7 h-0.5 bg-border max-md:hidden" />
      )}
      <ol
        className={cn(
          'relative grid grid-cols-1 sm:grid-cols-2',
          line ? 'gap-7 md:grid-cols-5' : 'gap-8 md:grid-cols-4',
        )}
      >
        {steps.map((s, i) => (
          <li key={s.title} className={`reveal rv-d${i} flex flex-col gap-3`}>
            <span
              aria-hidden="true"
              className={cn(
                'grid size-14 place-items-center rounded-full font-bold',
                line && i > 0 ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground',
              )}
            >
              {i + 1}
            </span>
            <span className="font-bold">{s.title}</span>
            <p className="text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
