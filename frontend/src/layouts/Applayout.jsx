
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import { Outlet, Navigate } from "react-router";
import { useUser } from "../hooks/user-context";

export default function AppLayout() {
  const { user, loading } = useUser();

  // Wait until authentication is checked
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // Protect dashboard pages
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-muted/30">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />

        <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
