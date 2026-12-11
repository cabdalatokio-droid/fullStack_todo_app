
import TodoForm from "../dashboard/TodoForm";
import { useUser } from "../../hooks/user-context";
import { ListTodo, LogOut, UserRound } from "lucide-react";
import toast from "react-hot-toast";

export default function Sidebar() {
  const { user, logOut } = useUser();

  const handleLogout = () => {
    try {
      logOut();
      toast.success("Logged out successfully");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <aside className="hidden h-screen w-72 shrink-0 flex-col bg-sidebar text-sidebar-foreground sm:flex">
      <div className="flex min-h-0 flex-1 flex-col px-5 py-6">
        <div className="mb-8">
          <p className="px-3 text-xs font-semibold uppercase tracking-[0.16em] text-sidebar-foreground/50">
            My workspace
          </p>
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-sidebar-primary px-4 py-3 text-sidebar-primary-foreground shadow-sm">
            <ListTodo className="size-5" aria-hidden="true" />
            <span className="font-medium">My tasks</span>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <TodoForm />
        </div>

        <div className="mt-auto border-t border-sidebar-border pt-5">
          <div className="mb-3 flex items-center gap-3 rounded-lg px-3 py-2">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sidebar-accent">
              <UserRound className="size-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {user?.username || "User"}
              </p>
              <p className="truncate text-xs text-sidebar-foreground/60">
                {user?.email || "Account"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <LogOut className="size-5" aria-hidden="true" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
