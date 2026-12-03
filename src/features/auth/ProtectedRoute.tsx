
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./useAuth";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        role="status"
        className="flex min-h-dvh items-center justify-center bg-background"
      >
        <div className="flex flex-col items-center gap-5">
          <span className="font-serif text-4xl text-primary">
            nevis<span className="text-accent">.</span>
          </span>

          <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />

          <p className="text-sm text-muted">
            Preparing your workspace...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
