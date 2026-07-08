import type { Metadata } from 'next';
import './globals.css';
import { QueryProvider } from '@/providers/QueryProvider';
import { Navbar } from '@/components/Navbar';
import { CommandPalette } from '@/components/CommandPalette';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Nestiva — Neo-Minimal Luxury Relocation Platform',
  description: 'The ultimate relocation operating system combining employment, accommodation, roommate matching, food, and budgeting into one seamless platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col justify-between selection:bg-accent selection:text-white">
        <QueryProvider>
          <Navbar />
          <CommandPalette />
          <main className="flex-grow pt-28">{children}</main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
