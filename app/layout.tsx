import type { Metadata } from 'next';
import { IBM_Plex_Sans } from 'next/font/google';
import './globals.css';
import './artifact-design.css';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://abhayjain.net'),
  icons: { icon: '/favicon.svg' },
  title: 'Abhay Jain — Senior Director, Power & Analog at Renesas',
  description: 'Abhay Jain leads Renesas Electronics’ Power & Analog business in India. His experience spans semiconductors, management consulting, energy, and industrial engineering.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Abhay Jain — Senior Director, Power & Analog at Renesas',
    description: 'Abhay Jain leads Renesas Electronics’ Power & Analog business in India.',
    url: 'https://abhayjain.net',
    siteName: 'Abhay Jain',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhay Jain — Senior Director, Power & Analog at Renesas',
    description: 'Abhay Jain leads Renesas Electronics’ Power & Analog business in India.',
    images: ['/Abhay_Jain_profile_pic.jpg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={ibmPlexSans.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
