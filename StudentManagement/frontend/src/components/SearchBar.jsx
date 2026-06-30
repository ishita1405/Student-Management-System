import { Search } from "lucide-react";

export default function SearchBar({ value, onChange, placeholder = "Search by name, email, or ID…" }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 shadow-sm focus-within:border-primary">
      <Search size={16} className="text-muted" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
      />
    </div>
  );
}
