'use client'

import Link from 'next/link'
import { useAuth } from './AuthProvider'

export default function Header() {
  const { user, loading } = useAuth()

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-2xl text-orange-600">✿✿</span>
          <div>
            <h1 className="font-serif text-2xl lowercase">bud again</h1>
            <small className="text-sm">Body Treatment and Massage</small>
          </div>
        </Link>

        <nav>
          <ul className="hidden md:flex gap-6">
            <li>
              <a href="#home" className="hover:text-orange-600">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-orange-600">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-orange-600">
                Services
              </a>
            </li>
            <li>
              <a href="#marketplace" className="hover:text-orange-600">
                Marketplace
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-orange-600">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {!loading && (
            <>
              {user ? (
                <>
                  <Link
                    href="/account"
                    className="text-gray-700 hover:text-orange-600 font-semibold"
                  >
                    {user.email}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="text-gray-700 hover:text-orange-600 font-semibold"
                  >
                    Login
                  </Link>
                  <span className="text-gray-300">|</span>
                  <Link
                    href="/auth/signup"
                    className="text-gray-700 hover:text-orange-600 font-semibold"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </>
          )}
          <a
            href="#contact"
            className="hidden md:inline-block bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </header>
  )
}
