import { notFound } from 'next/navigation'

export const metadata = { title: 'Mural Planet · Page not found' }

// Any URL that matches no page shows the site's 404 (not-found.tsx)
export default function CatchAll() {
  notFound()
}
