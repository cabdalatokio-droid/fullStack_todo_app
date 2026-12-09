import { useEffect } from "react";
import Profile from "./profile/profile";
import { Link, useLocation, useNavigate } from "react-router";
import { useUser } from "../hooks/useUser";

const Header = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const { user, loading } = useUser();

  const isLoginPage = pathname === "/login";
  const isRegisterPage = pathname === "/register";

  // Redirect authenticated users away from guest pages
  useEffect(() => {
    if (!loading && user && (isLoginPage || isRegisterPage)) {
      navigate("/home", { replace: true });
    }
  }, [user, loading, isLoginPage, isRegisterPage, navigate]);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border/60 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-4 px-6 py-3.5">

        <div className="flex items-center gap-3">
          <img
            src="/images/Diiwaan Teal Leaf Logo.png"
            alt="Diiwaan logo"
            className="h-16 w-auto max-w-[240px] object-contain drop-shadow-sm"
          />
        </div>

        {user ? (
          <Profile />
        ) : !isLoginPage ? (
          <Link
            to="/login"
            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
          >
            Login
          </Link>
        ) : null}

      </div>
    </header>
  );
};

export default Header;