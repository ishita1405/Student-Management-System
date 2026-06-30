import { Menu, Search, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar({ onMenuClick }) {
  const { user } = useAuth();
  const initials = user?.name
    ? user.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()
    : "—";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenuClick}
          className="p-2 transition rounded-lg text-ink hover:bg-canvas lg:hidden"
          aria-label="Toggle navigation menu"
        >
          <Menu size={20} />
        </button>

        <Link to="/dashboard" className="flex items-center gap-2.5">
          <span className="flex items-center justify-center text-sm font-semibold text-white rounded-full h-9 w-9 bg-primary font-display id-stripe">
            S
          </span>
          <span className="hidden text-lg font-semibold tracking-tight font-display sm:block">
          Stratford College

          </span>
        </Link>

        

        <div className="flex items-center gap-3 ml-auto">
          <button
            type="button"
            className="relative p-2 transition rounded-full text-muted hover:bg-canvas hover:text-ink"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
          </button>

          <Link
            to="/profile"
            className="flex items-center justify-center font-mono text-xs font-semibold rounded-full h-9 w-9 bg-primary/10 text-primary"
            title={user?.name || "Profile"}
          >
            {initials}
          </Link>
        </div>
      </div>
    </header>
  );
}
