import React from 'react'
import { Permanent_Marker, Poppins } from 'next/font/google'
import '@/styles/globals.css'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { RevealFallback } from '@/components/site/RevealFallback'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-poppins',
})

const marker = Permanent_Marker({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-marker',
})

export const metadata = {
  title: 'Mural Planet',
  description:
    'Hand-painted murals for restaurants, schools, hotels, brands and public spaces across Karachi.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${marker.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <RevealFallback />
      </body>
    </html>
  )
}
