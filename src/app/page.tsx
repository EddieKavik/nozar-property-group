import { Metadata } from 'next';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Nozar Property Group LLC - Get a Fair Cash Offer Today',
  description: 'We buy distressed and abandoned properties, renovate them, and improve neighborhoods. No repairs needed, no fees, no hassle. Get your fair cash offer today.',
  keywords: 'real estate investment, cash offer, property buyers, distressed properties, abandoned homes, property renovation, Phoenix real estate, Arizona property buyers',
  authors: [{ name: 'Nozar Property Group LLC' }],
  openGraph: {
    title: 'Nozar Property Group LLC - Get a Fair Cash Offer Today',
    description: 'We buy distressed and abandoned properties, renovate them, and improve neighborhoods. No repairs needed, no fees, no hassle.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Nozar Property Group LLC',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nozar Property Group LLC - Get a Fair Cash Offer Today',
    description: 'We buy distressed and abandoned properties, renovate them, and improve neighborhoods. No repairs needed, no fees, no hassle.',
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
  verification: {
    google: 'your-google-verification-code', // Replace with actual verification code
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}