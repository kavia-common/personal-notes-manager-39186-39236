import { component$, useSignal, useTask$, $ } from "@builder.io/qwik";
import type { PropFunction } from "@builder.io/qwik";
import type { Note } from "~/lib/notes/types";

type NotesListProps = {
  notes: Note[];
  selectedId?: string | null;
  onSelect$: PropFunction<(id: string) => void>;
  onSearch$: PropFunction<(q: string) => void>;
};

// PUBLIC_INTERFACE
export const NotesList = component$<NotesListProps>(
  ({ notes, selectedId, onSelect$, onSearch$ }) => {
    const search = useSignal("");

    useTask$(({ track }) => {
      track(() => search.value);
      onSearch$(search.value);
    });

    const onKeyDownItem$ = $((ev: KeyboardEvent, id: string) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        onSelect$(id);
      }
    });

    return (
      <section
        class="card"
        style={{
          margin: "1rem 0 1rem 1rem",
          padding: "1rem",
          height: "calc(100% - 2rem)",
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
        aria-label="Notes list"
      >
        <div style={{ marginBottom: ".5rem" }}>
          <label class="label" for="search-notes">
            Search notes
          </label>
          <input
            id="search-notes"
            class="input"
            placeholder="Search by title or content..."
            value={search.value}
            onInput$={(e) => (search.value = (e.target as HTMLInputElement).value)}
            aria-label="Search notes"
          />
        </div>

        <div
          style={{
            overflow: "auto",
            display: "flex",
            flexDirection: "column",
            gap: ".35rem",
          }}
          role="listbox"
          aria-label="Notes"
        >
          {notes.length === 0 ? (
            <div
              class="card"
              style={{
                padding: "1.25rem",
                textAlign: "center",
                color: "var(--color-muted)",
                borderStyle: "dashed",
              }}
              role="status"
            >
              No notes found. Create a new one to get started.
            </div>
          ) : (
            notes.map((n) => {
              const isActive = selectedId === n.id;
              return (
                <button
                  key={n.id}
                  role="option"
                  aria-selected={isActive}
                  class="btn"
                  style={{
                    justifyContent: "flex-start",
                    width: "100%",
                    borderColor: isActive ? "var(--color-primary)" : undefined,
                    background: isActive ? "rgba(37,99,235,0.08)" : undefined,
                  }}
                  onClick$={() => onSelect$(n.id)}
                  onKeyDown$={(e) => onKeyDownItem$(e as unknown as KeyboardEvent, n.id)}
                >
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <strong style={{ lineHeight: 1.2 }}>{n.title || "Untitled"}</strong>
                    <span style={{ fontSize: ".8rem", color: "var(--color-muted)" }}>
                      {new Date(n.updatedAt).toLocaleString()}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>
    );
  },
);
