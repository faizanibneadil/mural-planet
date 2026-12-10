import { notFound } from 'next/navigation'

// Any URL that matches no page shows the site's 404 (not-found.tsx)
export default function CatchAll() {
  notFound()
}
