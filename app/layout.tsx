import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Providers from '../components/Providers';
import YakshaChat from '../components/YakshaChat';

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yaksha | Internship Support · IIT Ropar',
  description: 'Search Vicharanashala internship FAQs, ask Yaksha Mini, or submit and track a support query.',
  icons: { icon: '/yaksha.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Providers>
          <div className="flex-1 flex flex-col">
            {children}
          </div>
          <YakshaChat />
        </Providers>
      </body>
    </html>
  );
}
