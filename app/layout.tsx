import type {Metadata} from 'next';
import { Playfair_Display, Inter, Amiri, Cairo } from 'next/font/google';
import './globals.css'; // Global styles

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['arabic'],
  variable: '--font-amiri',
});

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-cairo',
});

export const metadata: Metadata = {
  title: 'Remsh Salon & Spa | Dammam',
  description: 'Luxury Beauty & Pampering Experience in An Nada district, Dammam. Women-owned beauty salon.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${amiri.variable} ${cairo.variable}`}>
      <body suppressHydrationWarning className="font-sans bg-[#FCFBFA] text-[#2C2C2C]">
        {children}
      </body>
    </html>
  );
}
