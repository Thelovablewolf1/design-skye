import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Skye Hundermark Design | Luxury Branding & Packaging',
  description: 'Premium design studio specializing in iconic branding, packaging, and product design for luxury brands worldwide.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-beige-100 text-black">
        {children}
      </body>
    </html>
  )
}