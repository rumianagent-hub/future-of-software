import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'The Future of Software (2026–2041)',
  description:
    'A deep research report on how software will be built, deployed, extended, monetized, and interacted with in an AI-native world.',
  openGraph: {
    title: 'The Future of Software (2026–2041)',
    description: 'A deep research report synthesizing 95+ sources on AI-native software.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
