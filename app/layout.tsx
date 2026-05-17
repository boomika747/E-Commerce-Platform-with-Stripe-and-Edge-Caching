import './globals.css'
import type { Metadata } from 'next'
import CartHeader from './CartHeader'

export const metadata: Metadata = {
  title: 'E-Commerce Platform',
  description: 'A Next.js headless CMS e-commerce platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CartHeader />
        {children}
      </body>
    </html>
  )
}
