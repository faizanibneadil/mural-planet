import Image, { type StaticImageData } from 'next/image'

export type Project = { name: string; meta: string; sector: string; image: StaticImageData }

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Image
        src={project.image}
        alt={project.name}
        className="h-[260px] w-full rounded-xl object-cover"
        sizes="(min-width: 1024px) 400px, 100vw"
      />
      <div className="flex items-baseline gap-2 px-1.5">
        <span className="font-heading text-[19px] font-bold">{project.name}</span>
        <span className="ml-auto text-sm text-muted-foreground">{project.meta}</span>
      </div>
    </div>
  )
}
