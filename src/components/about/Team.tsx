import { SectionHeading } from '@/components/site/SectionHeading'

// Placeholder names and photos until real team details are ready
const team = ['Lead muralist', 'Designer', 'Site lead', 'Client manager']

export function Team() {
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 py-16 md:px-12">
      <SectionHeading>The team</SectionHeading>
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {team.map((role) => (
          <div key={role} className="flex flex-col items-center gap-3 text-center">
            <div className="grid aspect-square w-full max-w-[220px] place-items-center rounded-full bg-card text-sm text-muted-foreground">
              Team photo
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl font-bold">Team member</span>
              <span className="text-sm text-muted-foreground">{role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
