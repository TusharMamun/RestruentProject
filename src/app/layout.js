import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Restaurant - Savor Every Bite, Savor Every Moment',
  description: 'Welcome to a dining experience where flavor, freshness, and hospitality come together. Whether it\'s your first visit or your hundredth, every plate is made to impress.',
  keywords: 'restaurant, food, dining, cuisine, delivery, booking',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}