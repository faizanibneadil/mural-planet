import { Photo } from '@/components/site/Photo'
import type { Project } from '@/components/site/projects'

export function ProjectCard({ project, aspect }: { project: Project; aspect: string }) {
  return (
    <div className="flex flex-col gap-3.5">
      <Photo
        image={project.image}
        alt={project.name}
        className={aspect}
        sizes="(min-width: 1280px) 380px, (min-width: 821px) 31vw, 50vw"
      />
      <div className="flex flex-col">
        <span className="font-bold">{project.name}</span>
        <span className="text-[15px] text-muted-foreground">{project.meta}</span>
      </div>
    </div>
  )
}
