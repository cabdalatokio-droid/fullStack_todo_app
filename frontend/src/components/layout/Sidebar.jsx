
import TodoForm from "../dashboard/TodoForm";
import { useUser } from "../../hooks/user-context";
import { ListTodo, LogOut } from "lucide-react";
import toast from "react-hot-toast";

export default function Sidebar() {
  const { logOut } = useUser();

  const handleLogout = () => {
    try {
      logOut();
      toast.success("Logged out successfully");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <aside className="hidden sm:flex w-72 shrink-0 flex-col border-r border-sidebar-border bg-sidebar px-5 py-6 text-sidebar-foreground">
      <div className="mb-8">
        <p className="px-3 text-xs font-semibold uppercase tracking-[0.16em] text-sidebar-foreground/50">
          My workspace
        </p>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-sidebar-primary px-4 py-3 text-sidebar-primary-foreground shadow-sm">
          <ListTodo className="size-5" aria-hidden="true" />
          <span className="font-medium">My tasks</span>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto">
        <TodoForm />
      </div>

      <div className="mt-auto border-t border-sidebar-border pt-5">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <LogOut className="size-5" />
          Logout
        </button>
      </div>

    </aside>
  );
}
