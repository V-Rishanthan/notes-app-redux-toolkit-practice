import { useNotes } from "../hooks/useNotes";
import type { Note } from "../types";
import NoteItem from "./NoteItem";

const NotesList = () => {
  const { notes, filter, search } = useNotes();

  const filteredNotes = notes
    .filter((note: Note) => {
      if (filter === "COMPLETED") return note.completed;
      if (filter === "NOT_COMPLETED") return !note.completed;
      return true;
    })
    .filter((note: Note) =>
      note.title.toLowerCase().includes(search.toLowerCase()),
    );

  return (
    <div className="space-y-4">
      {filteredNotes.length === 0 && (
        <p className="text-center text-slate-500">No notes found.</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {filteredNotes.map((note: Note) => (
          <NoteItem key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
};

export default NotesList;
