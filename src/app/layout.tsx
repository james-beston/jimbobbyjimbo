import { Footer } from '@/components/global/footer';
import { NavBar } from '@/components/global/navbar';
import '@/styles/main.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';

const publicSans = localFont({
  src: './fonts/public-sans.woff2',
  variable: '--font-public-sans',
  display: 'swap',
});

const newsreader = localFont({
  src: './fonts/newsreader.woff2',
  variable: '--font-newsreader',
  display: 'swap',
});

const firaCode = localFont({
  src: './fonts/fira-code.woff2',
  variable: '--font-fira-code',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Jimbobbyjimbo',
  description: 'Writing into the void.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${publicSans.variable} ${newsreader.variable} ${firaCode.variable} antialiased`}
    >
      <body className="bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
        <div className="flex min-h-screen flex-col justify-between gap-y-6">
          <NavBar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
