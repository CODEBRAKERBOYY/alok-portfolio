import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Alok Yadav | Software Engineer & AI Trainer',
  description: 'Portfolio of Alok Yadav, a software engineer and AI Trainer at Mercor based in Kanpur, India.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
