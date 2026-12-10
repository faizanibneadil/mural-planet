import React from 'react'
import { Poppins } from 'next/font/google'
import '@/styles/globals.css'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
})

export const metadata = {
  title: 'Mural Planet',
  description:
    'Hand-painted murals for restaurants, schools, hotels, brands and public spaces across Karachi.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
