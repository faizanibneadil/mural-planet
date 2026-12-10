import { ProjectGrid } from '@/components/site/ProjectGrid'
import type { Project } from '@/components/site/ProjectCard'
import cafe from '../../../public/12.jpeg'
import school from '../../../public/18.jpeg'
import hotel from '../../../public/15.jpeg'
import brand from '../../../public/21.jpeg'
import community from '../../../public/7.jpeg'
import pizza from '../../../public/11.jpeg'
import lab from '../../../public/16.jpeg'
import suite from '../../../public/5.jpeg'
import logoWall from '../../../public/13.jpeg'

const projects: Project[] = [
  { name: 'Seaside cafe wall', meta: 'Restaurant · Clifton', sector: 'Restaurants', image: cafe },
  { name: 'Alphabet corridor', meta: 'School · Gulshan', sector: 'Schools', image: school },
  { name: 'Lobby feature wall', meta: 'Hotel · Saddar', sector: 'Hotels', image: hotel },
  { name: 'Product launch wall', meta: 'Brand · Tariq Road', sector: 'Brands', image: brand },
  { name: 'Community wall', meta: 'Public · Lyari', sector: 'Public', image: community },
  { name: '3D rooftop terrace', meta: 'Restaurant · DHA', sector: 'Restaurants', image: pizza },
  { name: 'Science lab wall', meta: 'School · North Nazimabad', sector: 'Schools', image: lab },
  { name: 'Suite headboard art', meta: 'Hotel · Shahrah-e-Faisal', sector: 'Hotels', image: suite },
  { name: 'Storefront logo wall', meta: 'Brand · Bahadurabad', sector: 'Brands', image: logoWall },
]

export function AllProjects() {
  return <ProjectGrid title="All projects" projects={projects} />
}
