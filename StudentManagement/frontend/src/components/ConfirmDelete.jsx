import Modal from "./Modal.jsx";

export default function ConfirmDelete({ open, studentName, onCancel, onConfirm, loading }) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title="Remove student record"
      footer={
        <>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-ink transition hover:bg-canvas"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-lg bg-danger px-4 py-2 text-sm font-medium text-white transition hover:bg-danger/90 disabled:opacity-60"
          >
            {loading ? "Removing…" : "Remove record"}
          </button>
        </>
      }
    >
      <p>
        This permanently removes <span className="font-semibold text-ink">{studentName}</span> from
        the registry. This cannot be undone.
      </p>
    </Modal>
  );
}
