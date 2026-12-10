import { BlogHero } from '@/components/blog/BlogHero'
import { FeaturedPost } from '@/components/blog/FeaturedPost'
import { PostGrid } from '@/components/blog/PostGrid'
import { CtaBand } from '@/components/site/CtaBand'

export const metadata = { title: 'Blog — Mural Planet' }

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <FeaturedPost />
      <PostGrid />
      <div className="h-16" />
      <CtaBand
        title="Got an idea for your wall?"
        text="Send us a photo and a few words about the space. We will turn it into a sketch."
        primary={{ label: 'WhatsApp a photo', href: '/contact' }}
        secondary={{ label: 'Call us', href: '/contact' }}
      />
    </>
  )
}
