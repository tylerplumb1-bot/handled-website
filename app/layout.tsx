import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Handled - Your Home, Handled',
  description: 'Home ownership is complex. We make it simple. Track maintenance, manage appliances, and never miss an important repair again.',
  keywords: 'home maintenance, appliance tracking, home ownership',
  openGraph: {
    title: 'Handled - Your Home, Handled',
    description: 'Home ownership is complex. We make it simple.',
    type: 'website',
  },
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
