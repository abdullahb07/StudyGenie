import type { Metadata } from 'next';
import { Inter, Lexend } from 'next/font/google';
import ErrorBoundary from '@/components/ui/ErrorBoundary';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const lexend = Lexend({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-lexend',
});

export const metadata: Metadata = {
  title: 'StudyGenie - AI-Powered Study Companion',
  description: 'Personalized learning with multi-agent AI tutors that understand your syllabus and learning style.',
  keywords: 'AI tutor, study companion, personalized learning, education technology',
  authors: [{ name: 'StudyGenie Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#3b82f6',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${lexend.variable}`}>
      <body className="font-sans bg-gray-50 text-gray-900 min-h-screen antialiased">
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}