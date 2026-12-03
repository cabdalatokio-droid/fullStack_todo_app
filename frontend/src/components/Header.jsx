import React from 'react'
import { Link } from 'react-router'

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border/60 backdrop-blur-sm backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-3.5">
        {/* Image part + Diwan brand part */}
        <div className="flex items-center gap-3">
          <img
            src="/images/Diiwaan Teal Leaf Logo.png"
            alt="Diiwaan logo"
            className="h-10 w-10 rounded-xl object-cover drop-shadow-sm"
          />
          {/* <span className="font-heading text-xl font-bold tracking-tight text-brand">
            Diiwaan
          </span> */}
        </div>

        {/* Login and Register part */}
        <nav className="flex items-center gap-4">
          <Link
            to="login"
            className="text-sm font-medium text-foreground hover:text-brand transition-colors"
          >
            Login
          </Link>
          <Link
            to="register"
            className="text-sm font-medium text-brand-foreground bg-brand hover:bg-brand/90 active:bg-brand/80 px-4 py-2 rounded-md transition-colors shadow-sm"
          >
            Register
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
