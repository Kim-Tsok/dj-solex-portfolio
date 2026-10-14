import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Mono, Inter, Syne } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const title = 'DJ Solex - DJ, Developer, Technician'
const description =
  'A Multi-talented Dj, software engineer and technician. Ranging from fixing devices to coding apps to making people break a move.'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000'),
  ),
  title,
  description,
  keywords: [
    'DJ Solex',
    'DJ in Jos',
    'Jos Nigeria DJ',
    'event DJ',
    'web developer Jos',
    'phone repair Jos',
    'laptop repair',
    'Afrobeats DJ',
    'Amapiano DJ',
  ],
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title,
    description,
    images: ['/icon.png'],
    type: 'website',
    locale: 'en_NG',
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: ['/icon.png'],
    creator: '@djsolex24',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#09090f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmMono.variable} ${inter.variable} bg-[#09090f] overflow-x-hidden`}
    >
      <body className="antialiased font-sans bg-[#09090f] overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
