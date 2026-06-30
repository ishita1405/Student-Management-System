import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, UserCheck, UserMinus, GraduationCap, ArrowUpRight } from "lucide-react";
import DashboardCard from "../components/DashboardCard.jsx";
import Loader from "../components/Loader.jsx";
import { getDashboardStats } from "../services/dashboardApi";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    getDashboardStats()
      .then((res) => mounted && setStats(res.data))
      .catch((err) => mounted && setError(err.message));
    return () => {
      mounted = false;
    };
  }, []);

  if (error) {
    return <p className="rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p>;
  }

  if (!stats) {
    return <Loader label="Pulling today's numbers" />;
  }

  const departmentEntries = Object.entries(stats.byDepartment);
  const maxDept = Math.max(...departmentEntries.map(([, v]) => v), 1);

  return (
    <div className="space-y-8">
      <div>
        <p className="tab-index-label text-muted">OVERVIEW</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
          Good to see you, {user?.name?.split(" ")[0] || "Registrar"}.
        </h1>
        <p className="mt-1 text-sm text-muted">Here's where the student roster stands today.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard label="Total students" value={stats.totalStudents} icon={Users} tone="primary" />
        <DashboardCard label="Active" value={stats.activeStudents} icon={UserCheck} tone="success" />
        <DashboardCard label="On leave" value={stats.onLeave} icon={UserMinus} tone="accent" />
        <DashboardCard label="Graduated" value={stats.graduated} icon={GraduationCap} tone="danger" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-border bg-surface p-6 shadow-card lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">By department</h2>
            <span className="font-mono text-xs text-muted">avg GPA {stats.avgGpa}</span>
          </div>
          <div className="space-y-4">
            {departmentEntries.map(([dept, count]) => (
              <div key={dept}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-ink/80">{dept}</span>
                  <span className="font-mono text-xs text-muted">{count}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-canvas">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${(count / maxDept) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-card border border-border bg-surface p-6 shadow-card">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Recently enrolled</h2>
            <Link to="/students" className="flex items-center gap-1 text-xs font-medium text-primary">
              View all <ArrowUpRight size={13} />
            </Link>
          </div>
          <ul className="space-y-3">
            {stats.recent.map((s) => (
              <li key={s.id}>
                <Link
                  to={`/students/${s.id}`}
                  className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-canvas"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: s.avatarColor }}
                  >
                    {s.firstName[0]}
                    {s.lastName[0]}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">
                      {s.firstName} {s.lastName}
                    </p>
                    <p className="truncate text-xs text-muted">{s.course}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
