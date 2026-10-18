import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { OrganizationJsonLd, WebSiteJsonLd } from '@/components/seo/JsonLd';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Elvantis Global',
    default: 'Elvantis Global | Premium Footballs & Badmintons — Wholesale Export',
  },
  description:
    'Elvantis Global — B2B supplier of premium match footballs and carbon badminton equipment. Direct wholesale export from Sialkot, Pakistan for distributors, clubs, and sports brands.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://elvantis.company'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/favicon/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://elvantis.company',
    siteName: 'Elvantis Global',
    title: 'Elvantis Global | Sports Equipment Supplier',
    description:
      'B2B wholesale supplier of match footballs and carbon badminton equipment. Direct export from Sialkot, Pakistan.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Elvantis Global — Match Footballs & Badminton Equipment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elvantis Global | Sports Equipment Supplier',
    description:
      'B2B wholesale export supplier of match footballs and carbon badminton equipment.',
    images: ['/og-image.png'],
  },
};

const themeScript = `
  (function() {
    try {
      var stored = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || (!stored && prefersDark)) {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface antialiased font-body">
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <Header />
        <main className="flex-1 pt-16 sm:pt-[68px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
