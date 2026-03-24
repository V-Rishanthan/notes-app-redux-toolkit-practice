import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { addNote } from "../features/notesSlice";

const AddNoteForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (!title) return;
    dispatch(addNote({ title, description }));
    setTitle("");
    setDescription("");
  };

  return (
    <div className="space-y-3">
      <input
        className="input-field"
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="input-field"
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button className="btn-primary" onClick={handleAdd}>
        Add Note
      </button>
    </div>
  );
};

export default AddNoteForm;
