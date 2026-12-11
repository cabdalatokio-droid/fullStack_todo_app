
import Profile from "../profile/profile";
import { useUser } from "../../hooks/user-context";

const Header = () => {
  const { user, loading } = useUser();

  return (
    <header className="h-16 shrink-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur">
      <div className="flex h-full items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <img
            src="/images/Diiwaan Teal Leaf Logo.png"
            alt="TaskFlow"
            className="h-10 w-10 rounded-xl object-contain"
          />
          <div>
            <p className="font-semibold leading-tight text-foreground">
              TaskFlow
            </p>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Task management workspace
            </p>
          </div>
        </div>

        {!loading && user && (
          <Profile />
        )}
      </div>
    </header>
  );
};

export default Header;
