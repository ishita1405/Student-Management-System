import { useState } from "react";

const initialPrefs = {
  emailNotifications: true,
  weeklyDigest: false,
  defaultView: "grid",
  recordsPerPage: "8",
};

export default function Settings() {
  const [prefs, setPrefs] = useState(initialPrefs);
  const [saved, setSaved] = useState(false);

  function toggle(key) {
    setPrefs((p) => ({ ...p, [key]: !p[key] }));
    setSaved(false);
  }

  function handleSelect(e) {
    setPrefs((p) => ({ ...p, [e.target.name]: e.target.value }));
    setSaved(false);
  }

  function handleSave(e) {
    e.preventDefault();
    // These preferences are kept in memory only for this session;
    // wire this up to /api once a preferences endpoint exists.
    setSaved(true);
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <p className="tab-index-label text-muted">PREFERENCES</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-muted">Tune how the registry looks and notifies you.</p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-card border border-border bg-surface p-6 shadow-card"
      >
        {saved && (
          <p className="rounded-lg bg-success/10 px-3 py-2 text-sm text-success">
            Preferences saved for this session.
          </p>
        )}

        <ToggleRow
          label="Email notifications"
          description="Get notified when a record is added or changed."
          checked={prefs.emailNotifications}
          onChange={() => toggle("emailNotifications")}
        />
        <ToggleRow
          label="Weekly digest"
          description="A Monday summary of new enrollments and status changes."
          checked={prefs.weeklyDigest}
          onChange={() => toggle("weeklyDigest")}
        />

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Default students view</span>
          <select
            name="defaultView"
            value={prefs.defaultView}
            onChange={handleSelect}
            className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="grid">Card grid</option>
            <option value="table">Table</option>
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Records per page</span>
          <select
            name="recordsPerPage"
            value={prefs.recordsPerPage}
            onChange={handleSelect}
            className="w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="8">8</option>
            <option value="12">12</option>
            <option value="16">16</option>
          </select>
        </label>

        <button
          type="submit"
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-light"
        >
          Save preferences
        </button>
      </form>
    </div>
  );
}

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="text-xs text-muted">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-primary" : "bg-border"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
            checked ? "left-5" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}
