
import Profile from "../profile/profile";
import { useUser } from "../../hooks/user-context";

const Header = () => {
  const { user, loading } = useUser();

  return (
    <header className="z-50 h-20 shrink-0 border-b border-border/60 bg-background/95 backdrop-blur">
      <div className="flex h-full items-center justify-between px-4 sm:px-6">
        <div />
        {!loading && user && <Profile />}
      </div>
    </header>
  );
};

export default Header;
