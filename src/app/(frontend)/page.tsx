import { ArtistInvite } from '@/components/home/ArtistInvite'
import { Hero } from '@/components/home/Hero'
import { Highlights } from '@/components/home/Highlights'
import { HowItWorks } from '@/components/home/HowItWorks'
import { RecentWalls } from '@/components/home/RecentWalls'
import { Reviews } from '@/components/home/Reviews'
import { WhatWePaint } from '@/components/home/WhatWePaint'
import { CtaBand } from '@/components/site/CtaBand'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <ArtistInvite />
      <RecentWalls />
      <WhatWePaint />
      <HowItWorks />
      <Reviews />
      <CtaBand
        title="Have a wall in mind?"
        text="Send a photo of the wall on WhatsApp. We reply with ideas and a quote within a day."
      />
    </>
  )
}
