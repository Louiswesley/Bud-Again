import './globals.css'
import React from 'react'
import { AuthProvider } from './components/AuthProvider'
import Header from './components/Header'

export const metadata = {
  title: 'Budagain Spa',
  description: 'Luxury Treatment Services Ikorodu',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Header />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
