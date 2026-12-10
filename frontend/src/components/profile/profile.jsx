
import { LogOut } from "lucide-react";
import { Button } from "../ui/button";
import { useUser } from "../../hooks/user-context";

export default function Profile() {
  const { user, loading, logOut } = useUser();

  if (loading) {
    return <div className="h-10" aria-label="Loading profile" />;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-sm font-semibold text-white">
        {(user.username || user.email || "U")[0].toUpperCase()}
      </div>

      <div className="hidden min-w-0 sm:block">
        <p className="truncate text-sm font-medium text-foreground">
          {user.username || "User"}
        </p>

        <p className="truncate text-xs text-muted-foreground">
          {user.email || ""}
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={logOut}
        className="shrink-0"
      >
        <LogOut aria-hidden="true" />
        <span className="hidden sm:inline">Log out</span>
      </Button>
    </div>
  );
}
