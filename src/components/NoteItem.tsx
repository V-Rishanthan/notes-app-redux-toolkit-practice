import type { Note } from "../types";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { deleteNote, toggleNote } from "../features/notesSlice";

interface Props {
  note: Note;
}

const NoteItem = ({ note }: Props) => {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-card">
      <div className="mb-3">
        <h3
          className={`text-lg font-semibold ${note.completed ? "line-through text-slate-400" : "text-slate-800"}`}
        >
          {note.title}
        </h3>
        <p className="text-slate-600">
          {note.description || "No description provided."}
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => dispatch(toggleNote(note.id))}
          className="btn-secondary"
        >
          {note.completed ? "Undo" : "Complete"}
        </button>
        <button
          onClick={() => dispatch(deleteNote(note.id))}
          className="btn-primary bg-red-500 hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default NoteItem;
