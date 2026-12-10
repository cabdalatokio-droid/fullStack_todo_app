
import TodoForm from "../dashboard/TodoForm";
import { useUser } from "../../hooks/user-context";
import { LogOut } from "lucide-react";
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
    <aside className="hidden sm:flex w-72 shrink-0 flex-col border-r border-border/60 bg-background px-6 py-6">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <img
          src="/images/Diiwaan Teal Leaf Logo.png"
          alt="TaskFlow logo"
          className="h-12 w-auto max-w-[200px] object-contain"
        />
        <span className="font-semibold text-foreground">
          TaskFlow
        </span>
      </div>

      {/* Todo Form */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <TodoForm />
      </div>

      {/* Logout at bottom */}
      <div className="mt-auto border-t border-border/60 pt-5">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-destructive transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>

    </aside>
  );
}
