import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, UserPlus, Settings, LogOut, X } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, index: "01" },
  { to: "/students", label: "Students", icon: Users, index: "02" },
  { to: "/students/new", label: "Add Student", icon: UserPlus, index: "03" },
  { to: "/settings", label: "Settings", icon: Settings, index: "04" },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { logout } = useAuth();

  const content = (
    <nav className="flex h-full flex-col gap-1 px-3 py-6">
      <p className="tab-index-label px-3 pb-3 text-muted">REGISTRY MENU</p>
      {links.map(({ to, label, icon: Icon, index }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/students"}
          onClick={onClose}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-primary text-white shadow-card"
                : "text-ink/75 hover:bg-canvas hover:text-ink"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`tab-index-label ${isActive ? "text-white/70" : "text-muted"}`}
              >
                {index}
              </span>
              <Icon size={17} />
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}

      <button
        type="button"
        onClick={logout}
        className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-danger transition hover:bg-danger/10"
      >
        <LogOut size={17} />
        Sign out
      </button>
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-[65px] hidden h-[calc(100vh-65px)] w-60 shrink-0 border-r border-border bg-surface lg:block">
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={onClose} aria-hidden="true" />
          <div className="relative h-full w-64 bg-surface shadow-lift animate-fade-up">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="font-display text-sm font-semibold">Menu</span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1.5 text-muted hover:bg-canvas"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}
