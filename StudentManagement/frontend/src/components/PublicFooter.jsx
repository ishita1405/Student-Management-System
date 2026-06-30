import { Link } from "react-router-dom";
import { MapPin, Mail, Phone } from "lucide-react";

const columns = [
  {
    title: "Explore",
    links: [
      { to: "/about", label: "About the college" },
      { to: "/courses", label: "Programs & courses" },
      { to: "/faculty", label: "Faculty directory" },
      { to: "/admissions", label: "Admissions" },
    ],
  },
  {
    title: "Portal",
    links: [
      { to: "/login", label: "Student / staff login" },
      { to: "/register", label: "Create an account" },
      { to: "/contact", label: "Contact registrar" },
    ],
  },
];

export default function PublicFooter() {
  return (
    <footer className="border-t border-border bg-ink text-white/80">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-sm font-semibold text-ink">
              S
            </span>
            <span className="font-display text-lg font-semibold text-white">Stratford College</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-white/60">
            A residential college for Engineering, Science and Management, committed to
            rigorous teaching and a close-knit campus community.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="tab-index-label text-white/40">{col.title.toUpperCase()}</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-white/70 transition hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="tab-index-label text-white/40">CONTACT</p>
          <ul className="mt-3 space-y-2.5 text-sm text-white/70">
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="mt-0.5 shrink-0" /> Civil Lines, Nagpur, Maharashtra, India
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={15} className="shrink-0" /> +91 712 555 0142
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={15} className="shrink-0" /> registrar@stratfordcollege.edu
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Stratford College. All rights reserved.</p>
          <p className="font-mono">Built on the Registrar student management platform.</p>
        </div>
      </div>
    </footer>
  );
}