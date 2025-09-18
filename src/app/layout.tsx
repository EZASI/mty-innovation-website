import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'MTY Innovation - Build Systems That Compound',
  description: 'We design AI products, data infrastructure, and quant strategies that turn complexity into compounding advantage.',
  keywords: ['AI', 'Innovation', 'Venture Studio', 'Finance', 'Hospitality', 'Enterprise AI'],
  authors: [{ name: 'MTY Innovation' }],
  creator: 'MTY Innovation',
  publisher: 'MTY Innovation',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://mty-innovation.com'),
  openGraph: {
    title: 'MTY Innovation - Build Systems That Compound',
    description: 'We design AI products, data infrastructure, and quant strategies that turn complexity into compounding advantage.',
    url: 'https://mty-innovation.com',
    siteName: 'MTY Innovation',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MTY Innovation',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MTY Innovation - Build Systems That Compound',
    description: 'We design AI products, data infrastructure, and quant strategies that turn complexity into compounding advantage.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
