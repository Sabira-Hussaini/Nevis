
import { Menu, Search, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../features/auth/useAuth";

interface WorkspaceHeaderProps {
  onMenuClick: () => void;
}

export default function WorkspaceHeader({
  onMenuClick,
}: WorkspaceHeaderProps) {
  const { signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setLoading(true);
    setError("");

    try {
      await signOut();
    } catch {
      setError("Unable to log out.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <header className="border-b border-border bg-background px-5 py-4 sm:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="text-primary lg:hidden"
          >
            <Menu size={23} />
          </button>

          <p className="text-sm font-medium text-primary">
            My workspace
          </p>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            disabled
            aria-label="Search documents"
            className="text-muted disabled:opacity-60"
          >
            <Search size={20} />
          </button>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className="flex items-center gap-2 text-sm text-muted hover:text-primary disabled:opacity-60"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">
              {loading ? "Logging out..." : "Log out"}
            </span>
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </header>
  );
}
