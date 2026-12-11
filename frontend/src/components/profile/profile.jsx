
import { LogOut, Mail, UserRound } from "lucide-react";
import { Button } from "../ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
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
    <Popover>
      <PopoverTrigger
        aria-label="Open profile menu"
        className="flex size-10 items-center justify-center rounded-full border border-brand/20 bg-brand-subtle text-brand shadow-sm transition hover:bg-brand hover:text-brand-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <UserRound className="size-5" aria-hidden="true" />
      </PopoverTrigger>

      <PopoverContent align="end" sideOffset={8} className="w-72 gap-4">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
            <UserRound className="size-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold text-foreground">
              {user.username || "User"}
            </p>
            <p className="text-xs text-muted-foreground">Account profile</p>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-muted/40 p-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{user.email || "No email available"}</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={logOut}
          className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut aria-hidden="true" />
          Log out
        </Button>
      </PopoverContent>
    </Popover>
  );
}
