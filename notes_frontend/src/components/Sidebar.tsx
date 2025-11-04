import { component$ } from "@builder.io/qwik";
import type { PropFunction } from "@builder.io/qwik";

type SidebarProps = {
  onNewNote$: PropFunction<() => void>;
};

// PUBLIC_INTERFACE
export const Sidebar = component$<SidebarProps>(({ onNewNote$ }) => {
  return (
    <aside
      class="card"
      style={{
        margin: "1rem",
        padding: "1rem",
        height: "calc(100% - 2rem)",
        position: "sticky",
        top: "5rem",
      }}
      aria-label="Sidebar"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <button class="btn btn-primary" onClick$={onNewNote$} aria-label="Create new note">
          <span aria-hidden="true">＋</span>
          New Note
        </button>

        <nav aria-label="Navigation">
          <button class="btn" style={{ width: "100%", justifyContent: "flex-start" }}>
            📒 All Notes
          </button>
          <button
            class="btn"
            style={{ width: "100%", justifyContent: "flex-start", opacity: 0.65 }}
            disabled
            title="Tags coming soon"
          >
            🏷️ Tags
          </button>
        </nav>
      </div>
    </aside>
  );
});
