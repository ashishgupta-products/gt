import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'GrandTest — AI-Powered MCQ Assessment & Ranking Platform',
  description: 'Upload MCQ question papers in PDF or DOCX, decide answer keys with AI reasoning or manual review, and compete on live leaderboards with instant rankings.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased selection:bg-indigo-500 selection:text-white">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 text-center text-xs text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p>© 2026 GrandTest. Built for modern assessments & AI-driven learning.</p>
              <div className="flex items-center gap-4">
                <span>PDF & DOCX Ingestion</span>
                <span>•</span>
                <span>Gemini AI Reasoner</span>
                <span>•</span>
                <span>Live Ranking</span>
              </div>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
