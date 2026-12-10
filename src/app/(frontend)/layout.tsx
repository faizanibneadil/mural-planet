import React from 'react'
import { Poppins } from 'next/font/google'
import '@/styles/globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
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
        <main>{children}</main>
      </body>
    </html>
  )
}
