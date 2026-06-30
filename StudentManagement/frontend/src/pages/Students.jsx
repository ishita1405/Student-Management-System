import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, LayoutGrid, List as ListIcon } from "lucide-react";
import SearchBar from "../components/SearchBar.jsx";
import Filter from "../components/Filter.jsx";
import StudentCard from "../components/StudentCard.jsx";
import StudentTable from "../components/StudentTable.jsx";
import Pagination from "../components/Pagination.jsx";
import Loader from "../components/Loader.jsx";
import ConfirmDelete from "../components/ConfirmDelete.jsx";
import useStudents from "../hooks/useStudents.js";

const DEPARTMENTS = ["All", "Engineering", "Science", "Management"];
const STATUSES = ["All", "Active", "On Leave", "Graduated"];
const YEARS = ["All", "1", "2", "3", "4"];

export default function Students() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [year, setYear] = useState("All");
  const [page, setPage] = useState(1);
  const [view, setView] = useState("grid");
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filters = useMemo(
    () => ({ search, department, status, year, page, limit: 8 }),
    [search, department, status, year, page]
  );

  const { students, meta, loading, error, removeStudent } = useStudents(filters);

  async function handleConfirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await removeStudent(toDelete.id);
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="tab-index-label text-muted">REGISTRY</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
            Students
          </h1>
          <p className="mt-1 text-sm text-muted">{meta.total} records on file.</p>
        </div>
        <Link
          to="/students/new"
          className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-light"
        >
          <Plus size={16} /> Add student
        </Link>
      </div>

      <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-4 shadow-card sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <SearchBar
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
            />
          </div>
          <Filter
            label="Department"
            value={department}
            onChange={(v) => {
              setDepartment(v);
              setPage(1);
            }}
            options={DEPARTMENTS}
          />
          <Filter
            label="Status"
            value={status}
            onChange={(v) => {
              setStatus(v);
              setPage(1);
            }}
            options={STATUSES}
          />
          <Filter
            label="Year"
            value={year}
            onChange={(v) => {
              setYear(v);
              setPage(1);
            }}
            options={YEARS}
          />
        </div>

        <div className="flex gap-1 self-start rounded-lg border border-border p-1 sm:self-auto">
          <button
            type="button"
            onClick={() => setView("grid")}
            className={`rounded-md p-1.5 transition ${view === "grid" ? "bg-primary text-white" : "text-muted hover:bg-canvas"}`}
            aria-label="Grid view"
          >
            <LayoutGrid size={16} />
          </button>
          <button
            type="button"
            onClick={() => setView("table")}
            className={`rounded-md p-1.5 transition ${view === "table" ? "bg-primary text-white" : "text-muted hover:bg-canvas"}`}
            aria-label="Table view"
          >
            <ListIcon size={16} />
          </button>
        </div>
      </div>

      {loading ? (
        <Loader label="Fetching records" />
      ) : error ? (
        <p className="rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p>
      ) : view === "grid" ? (
        students.length === 0 ? (
          <div className="rounded-card border border-dashed border-border bg-surface py-16 text-center">
            <p className="font-display text-lg font-medium text-ink">No records match this view</p>
            <p className="mt-1 text-sm text-muted">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {students.map((s) => (
              <StudentCard key={s.id} student={s} />
            ))}
          </div>
        )
      ) : (
        <StudentTable students={students} onDelete={setToDelete} />
      )}

      {!loading && !error && (
        <Pagination
          page={meta.page}
          totalPages={meta.totalPages}
          onPrev={() => setPage((p) => Math.max(1, p - 1))}
          onNext={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
          onGoTo={setPage}
        />
      )}

      <ConfirmDelete
        open={Boolean(toDelete)}
        studentName={toDelete ? `${toDelete.firstName} ${toDelete.lastName}` : ""}
        onCancel={() => setToDelete(null)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
      />
    </div>
  );
}
