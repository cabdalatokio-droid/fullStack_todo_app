import Profile from "./profile/profile"
import { Link, useLocation } from "react-router"

const Header = () => {
  const { pathname } = useLocation()
  const isHomePage = pathname === "/home"
  const isLoginPage = pathname === "/login"

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border/60 backdrop-blur-sm backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-3.5">
        {/* Image part + Diwan brand part */}
        <div className="flex items-center gap-3">
          <img
            src="/images/Diiwaan Teal Leaf Logo.png"
            alt="Diiwaan logo"
            className="h-16 w-auto max-w-[240px] object-contain drop-shadow-sm"
          />
       
        </div>
        {isHomePage ? (
          <Profile />
        ) : !isLoginPage ? (
          <Link
            to="/login"
            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow-sm transition-colors hover:bg-brand/90"
          >
            Login
          </Link>
        ) : null}
      </div>
    </header>
  )
}

export default Header
