import { component$ } from "@builder.io/qwik";
import type { PropFunction } from "@builder.io/qwik";

type ConfirmDialogProps = {
  open: boolean;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm$: PropFunction<() => void>;
  onCancel$: PropFunction<() => void>;
};

// PUBLIC_INTERFACE
export const ConfirmDialog = component$<ConfirmDialogProps>(
  ({ open, title = "Confirm", description, confirmText = "Delete", cancelText = "Cancel", onConfirm$, onCancel$ }) => {
    if (!open) return null;

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          position: "fixed",
          inset: 0,
          display: "grid",
          placeItems: "center",
          background: "rgba(17,24,39,0.45)",
          zIndex: 50,
        }}
        onClick$={onCancel$}
      >
        <div
          class="card"
          style={{ padding: "1rem", width: "min(420px, 90vw)" }}
          onClick$={(e) => e.stopPropagation()}
        >
          <h3 style={{ margin: "0 0 .5rem" }}>{title}</h3>
          {description && (
            <p style={{ margin: "0 0 1rem", color: "var(--color-muted)" }}>{description}</p>
          )}
          <div style={{ display: "flex", gap: ".5rem", justifyContent: "flex-end" }}>
            <button class="btn" onClick$={onCancel$} autoFocus>
              {cancelText}
            </button>
            <button class="btn btn-danger" onClick$={onConfirm$}>
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    );
  },
);
