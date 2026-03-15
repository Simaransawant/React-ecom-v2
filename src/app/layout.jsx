import '@/styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileMenu from '@/components/layout/MobileMenu';
import Providers from '@/app/providers';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'NovaStore - Modern Ecommerce', template: '%s | NovaStore' },
  description: 'Modern production-ready ecommerce web application built with Next.js.',
  keywords: ['ecommerce', 'next.js', 'tailwind', 'shopping'],
  openGraph: {
    title: 'NovaStore',
    description: 'Modern production-ready ecommerce web application built with Next.js.',
    type: 'website'
  },
  twitter: { card: 'summary_large_image', title: 'NovaStore', description: 'Modern production-ready ecommerce web application.' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          <main className="min-h-[75vh] py-8">{children}</main>
          <Footer />
          <MobileMenu />
        </Providers>
      </body>
    </html>
  );
}
