import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Nozar Property Group LLC - Get a Fair Cash Offer Today',
    template: '%s | Nozar Property Group LLC'
  },
  description: 'We buy distressed and abandoned properties, renovate them, and improve neighborhoods. No repairs needed, no fees, no hassle. Get your fair cash offer today.',
  keywords: 'real estate investment, cash offer, property buyers, distressed properties, abandoned homes, property renovation, Phoenix real estate, Arizona property buyers',
  authors: [{ name: 'Nozar Property Group LLC' }],
  creator: 'Nozar Property Group LLC',
  publisher: 'Nozar Property Group LLC',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://nozarpropertygroup.com'), // Replace with actual domain
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nozarpropertygroup.com', // Replace with actual domain
    siteName: 'Nozar Property Group LLC',
    title: 'Nozar Property Group LLC - Get a Fair Cash Offer Today',
    description: 'We buy distressed and abandoned properties, renovate them, and improve neighborhoods. No repairs needed, no fees, no hassle.',
    images: [
      {
        url: '/images/og-image.jpg', // You'll need to create this image
        width: 1200,
        height: 630,
        alt: 'Nozar Property Group LLC - Real Estate Investment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nozar Property Group LLC - Get a Fair Cash Offer Today',
    description: 'We buy distressed and abandoned properties, renovate them, and improve neighborhoods. No repairs needed, no fees, no hassle.',
    images: ['/images/twitter-image.jpg'], // You'll need to create this image
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <meta name="theme-color" content="#0d9488" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}