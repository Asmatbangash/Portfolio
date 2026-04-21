import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: 'Asmat Ullah | Full Stack Developer',
  description: 'Full Stack MERN Developer specializing in building exceptional digital experiences. Explore my portfolio of web applications and projects.',
  keywords: ['Full Stack Developer', 'MERN Stack', 'React', 'Node.js', 'Web Developer', 'Portfolio'],
  authors: [{ name: 'Asmat Ullah' }],
  openGraph: {
    title: 'Asmat Ullah | Full Stack Developer',
    description: 'Full Stack MERN Developer specializing in building exceptional digital experiences.',
    type: 'website',
  },
  icons: {
    icon:  [
      { url: '/favicon.png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
    generator: 'app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body  cz-shortcut-listen="true" className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
