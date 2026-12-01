import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700', '800'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'GrandTest — Mock Tests, Past Papers & Live Rankings',
  description:
    'Practice official-pattern mock tests and previous year papers across national and state exams, or upload PDF/DOCX papers for instant scoring and rankings.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 antialiased selection:bg-blue-600 selection:text-white">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <footer className="border-t border-slate-200 dark:border-zinc-800 py-6 text-xs text-slate-500 dark:text-zinc-400 bg-white dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-zinc-200">GrandTest</span>
                <span>•</span>
                <span>© 2026 All rights reserved</span>
              </div>
              <div className="flex flex-wrap items-center gap-5 font-medium">
                <Link href="/exams" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Exam Portals
                </Link>
                <Link href="/browse" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Test Series
                </Link>
                <Link href="/compete" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  1v1 Practice
                </Link>
                <Link href="/create" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Upload Paper
                </Link>
              </div>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
