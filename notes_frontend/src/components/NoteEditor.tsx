import { component$, useSignal, useTask$, $ } from "@builder.io/qwik";
import type { PropFunction } from "@builder.io/qwik";
import type { Note } from "~/lib/notes/types";

type NoteEditorProps = {
  note: Note | null;
  onChange$: PropFunction<(next: { title: string; content: string }) => void>;
  onDelete$: PropFunction<() => void>;
  saving?: boolean;
};

// PUBLIC_INTERFACE
export const NoteEditor = component$<NoteEditorProps>(({ note, onChange$, onDelete$, saving }) => {
  const title = useSignal(note?.title ?? "");
  const content = useSignal(note?.content ?? "");
  const debounced = useSignal(0);

  useTask$(({ track }) => {
    const n = track(() => note?.id);
    title.value = note?.title ?? "";
    content.value = note?.content ?? "";
    debounced.value = (debounced.value + 1) % 1_000_000; // reset debounce counter on note change
    void n;
  });

  // Autosave with debounce 600ms
  useTask$(({ track, cleanup }) => {
    track(() => title.value);
    track(() => content.value);
    const id = setTimeout(() => {
      if (note) {
        onChange$({ title: title.value, content: content.value });
      }
    }, 600);
    cleanup(() => clearTimeout(id));
  });

  const onTitleInput$ = $((e: Event) => {
    title.value = (e.target as HTMLInputElement).value;
  });
  const onContentInput$ = $((e: Event) => {
    content.value = (e.target as HTMLTextAreaElement).value;
  });

  if (!note) {
    return (
      <section
        class="card"
        style={{ margin: "1rem", padding: "2rem", minHeight: "300px", display: "grid", placeItems: "center" }}
        aria-label="Empty state"
      >
        <div style={{ textAlign: "center", color: "var(--color-muted)" }}>
          <div style="font-size:2rem; margin-bottom:.25rem;">📝</div>
          <div>Select or create a note to begin.</div>
        </div>
      </section>
    );
  }

  return (
    <section class="card" style={{ margin: "1rem", padding: "1rem", minHeight: "300px" }} aria-label="Note editor">
      <div style={{ display: "flex", justifyContent: "space-between", gap: ".75rem", alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <label class="label" for="note-title">Title</label>
          <input
            id="note-title"
            class="input"
            placeholder="Note title..."
            value={title.value}
            onInput$={onTitleInput$}
          />
        </div>
        <button class="btn" onClick$={onDelete$} aria-label="Delete note" title="Delete note">
          🗑️
        </button>
      </div>

      <div style={{ marginTop: ".75rem" }}>
        <label class="label" for="note-content">Content</label>
        <textarea
          id="note-content"
          class="textarea"
          placeholder="Write your thoughts..."
          value={content.value}
          onInput$={onContentInput$}
        />
      </div>

      <div style={{ marginTop: ".5rem", fontSize: ".8rem", color: "var(--color-muted)" }} role="status" aria-live="polite">
        {saving ? "Saving..." : "All changes saved."}
      </div>
    </section>
  );
});
