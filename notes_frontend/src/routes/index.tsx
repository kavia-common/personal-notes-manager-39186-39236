import {
  component$,
  useStore,
  useTask$,
  $,
} from "@builder.io/qwik";
import { useLocation, useNavigate, type DocumentHead } from "@builder.io/qwik-city";
import { Header } from "~/components/Header";
import { Sidebar } from "~/components/Sidebar";
import { NotesList } from "~/components/NotesList";
import { NoteEditor } from "~/components/NoteEditor";
import { ConfirmDialog } from "~/components/ConfirmDialog";
import type { Note } from "~/lib/notes/types";
import { list as listNotes, create as createNote, update as updateNote, remove as removeNote } from "~/lib/notes/service";

// PUBLIC_INTERFACE
export default component$(() => {
  const nav = useNavigate();
  const loc = useLocation();
  const state = useStore({
    notes: [] as Note[],
    filtered: [] as Note[],
    selectedId: null as string | null,
    selected: null as Note | null,
    query: "",
    saving: false,
    confirmDeleteOpen: false,
  });

  const refresh = $(async () => {
    const list = await listNotes({ q: state.query });
    state.notes = list;
    state.filtered = list;
    if (state.selectedId) {
      state.selected = list.find((n) => n.id === state.selectedId) ?? null;
    }
  });

  useTask$(async () => {
    await refresh();
    // Deep-link support via /?id=
    const url = new URL(loc.url);
    const idParam = url.searchParams.get("id");
    if (idParam) {
      state.selectedId = idParam;
      state.selected = state.notes.find((n) => n.id === idParam) ?? null;
    } else if (state.notes.length) {
      state.selectedId = state.notes[0].id;
      state.selected = state.notes[0];
      const u = new URL(loc.url);
      u.searchParams.set("id", state.selectedId);
      nav(u.pathname + "?" + u.searchParams.toString(), { replaceState: true });
    }
  });

  const handleSearch$ = $(async (q: string) => {
    state.query = q;
    await refresh();
  });

  const handleSelect$ = $((id: string) => {
    state.selectedId = id;
    state.selected = state.notes.find((n) => n.id === id) ?? null;
    const u = new URL(loc.url);
    u.searchParams.set("id", id);
    nav(u.pathname + "?" + u.searchParams.toString(), { replaceState: true });
  });

  const handleNewNote$ = $(async () => {
    const created = await createNote({ title: "Untitled", content: "" });
    await refresh();
    state.selectedId = created.id;
    state.selected = created;
    const u = new URL(loc.url);
    u.searchParams.set("id", created.id);
    nav(u.pathname + "?" + u.searchParams.toString(), { replaceState: false });
  });

  const handleChange$ = $(async (next: { title: string; content: string }) => {
    if (!state.selectedId) return;
    state.saving = true;
    await updateNote(state.selectedId, next);
    await refresh();
    state.saving = false;
  });

  const handleDelete$ = $(() => {
    state.confirmDeleteOpen = true;
  });

  const confirmDelete$ = $(async () => {
    if (!state.selectedId) return;
    await removeNote(state.selectedId);
    state.confirmDeleteOpen = false;
    await refresh();
    // After deletion, select first item if any
    if (state.notes.length) {
      state.selectedId = state.notes[0].id;
      state.selected = state.notes[0];
      const u = new URL(loc.url);
      u.searchParams.set("id", state.selectedId);
      nav(u.pathname + "?" + u.searchParams.toString(), { replaceState: true });
    } else {
      state.selectedId = null;
      state.selected = null;
      const u = new URL(loc.url);
      u.searchParams.delete("id");
      nav(u.pathname + "?" + u.searchParams.toString(), { replaceState: true });
    }
  });

  const cancelDelete$ = $(() => {
    state.confirmDeleteOpen = false;
  });

  return (
    <div class="app-container">
      <Header />
      <div class="app-content">
        <Sidebar onNewNote$={handleNewNote$} />
        <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", minHeight: 0 }}>
          <NotesList
            notes={state.filtered}
            selectedId={state.selectedId}
            onSelect$={handleSelect$}
            onSearch$={handleSearch$}
          />
          <NoteEditor
            note={state.selected}
            onChange$={handleChange$}
            onDelete$={handleDelete$}
            saving={state.saving}
          />
        </div>
      </div>

      <ConfirmDialog
        open={state.confirmDeleteOpen}
        title="Delete note?"
        description="This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm$={confirmDelete$}
        onCancel$={cancelDelete$}
      />
    </div>
  );
});

export const head: DocumentHead = {
  title: "Ocean Notes",
  meta: [
    {
      name: "description",
      content: "A simple personal notes manager built with Qwik.",
    },
  ],
};
