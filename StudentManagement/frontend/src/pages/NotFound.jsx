import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Compass size={26} />
      </span>
      <p className="tab-index-label text-muted">404</p>
      <h1 className="mt-1 font-display text-3xl font-semibold text-ink">This record doesn't exist</h1>
      <p className="mt-2 max-w-sm text-sm text-muted">
        The page you're looking for may have been moved or the link is out of date.
      </p>
      <Link
        to="/dashboard"
        className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-light"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
