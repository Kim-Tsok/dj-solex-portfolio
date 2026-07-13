import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DJ Solex - DJ, Developer, Technician',
  description: 'A Multi-talented Dj, software engineer and technician. Ranging from fixing devices to coding apps to making people break a move.',
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: 'DJ Solex - DJ, Developer, Technician',
    description: 'A Multi-talented Dj, software engineer and technician. Ranging from fixing devices to coding apps to making people break a move.',
    images: ['/icon.png'],
  },
  twitter: {
    card: 'summary',
    title: 'DJ Solex - DJ, Developer, Technician',
    description: 'A Multi-talented Dj, software engineer and technician. Ranging from fixing devices to coding apps to making people break a move.',
    images: ['/icon.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-slate-950 overflow-x-hidden">
      <body className="antialiased bg-slate-950 overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
