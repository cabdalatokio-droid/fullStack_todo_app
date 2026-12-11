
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
    <div className="h-screen flex flex-col overflow-hidden bg-muted/30">

      {/* Permanent Header */}
      <Header />

      <div className="flex flex-1 min-h-0 overflow-hidden">

        {/* Permanent Sidebar */}
        <Sidebar />

        {/* Dynamic Page Content */}
        <main className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
}
