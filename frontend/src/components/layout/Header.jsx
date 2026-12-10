
import Profile from "../profile/profile";
import { useUser } from "../../hooks/user-context";

const Header = () => {
  const { user, loading } = useUser();

  return (
    <header className="h-16 shrink-0 z-50 bg-background border-b border-border/60">

      <div className="flex h-full items-center justify-between px-6">

        <div className="font-semibold text-lg tracking-tight text-foreground">
          TaskFlow
        </div>

        {!loading && user && (
          <Profile />
        )}

      </div>

    </header>
  );
};

export default Header;
