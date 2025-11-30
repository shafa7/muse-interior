import type { Metadata } from 'next';
import './globals.css';

// Import providers
import ReduxProvider from '@/components/shared/ReduxProvider';
import ThemeProvider from '@/components/shared/ThemeProvider';

// Optional: Import a nice font (e.g., Playfair Display for elegance)
import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif', // Use for headings
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans', // Use for body text
});

export const metadata: Metadata = {
  title: 'MUSE Interior Design',
  description: 'Sophisticated interior design projects and services.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Note: The 'dark' class is applied by the ThemeProvider, but we ensure the class names are available
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <ReduxProvider>
          <ThemeProvider>
            {/* The main application content */}
            {children}
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}