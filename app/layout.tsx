import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HireCipher - We decode how hiring systems think',
  description: 'Optimize your resume for ATS systems and land your dream job',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

