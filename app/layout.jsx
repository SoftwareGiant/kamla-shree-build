import { Archivo } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], display: 'swap', variable: '--font' });

export const metadata = { title: { default: 'Kamla Shree Build | Steel buildings and industrial systems', template: '%s | Kamla Shree Build' }, description: site.description };
export const viewport = { themeColor: '#0b2538' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body><a className="skip" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body>
    </html>
  );
}
