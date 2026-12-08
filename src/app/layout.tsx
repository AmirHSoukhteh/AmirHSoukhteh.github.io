import './globals.css';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import ThemeProvider from '@/components/ThemeProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { globalConfig } from '@/config/global';

const serif = localFont({
  src: './fonts/Newsreader-latin-wght.woff2',
  variable: '--font-serif',
  weight: '200 800',
  display: 'swap',
});

const sans = localFont({
  src: './fonts/SourceSans3-latin-wght.woff2',
  variable: '--font-sans',
  weight: '200 900',
  display: 'swap',
});

const { name, role, description, url } = globalConfig.site;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: `${name} — ${role}`, template: `%s — ${name}` },
  description,
  authors: [{ name, url }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: name,
    title: `${name} — ${role}`,
    description,
    url: '/',
    locale: 'en_US',
  },
  twitter: { card: 'summary', title: `${name} — ${role}`, description },
  icons: { icon: '/assets/images/favicon.png', apple: '/assets/images/favicon.png' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F4EE' },
    { media: '(prefers-color-scheme: dark)', color: '#171614' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink focus:outline focus:outline-2 focus:outline-accent"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
