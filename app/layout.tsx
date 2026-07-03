import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Budagain Spa',
  description: 'Luxury Treatment Services Ikorodu',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
