import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";
import { setFilter, setSearch } from "../features/notesSlice";
import type { FilterType } from "../types";

const FilterNotes = () => {
  const dispatch = useDispatch<AppDispatch>();
  const filter = useSelector((state: RootState) => state.notes.filter);

  return (
    <div className="space-y-4">
      <input
        className="input-field"
        type="text"
        placeholder="Search notes..."
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      <div className="flex flex-wrap gap-2">
        {(["ALL", "COMPLETED", "NOT_COMPLETED"] as FilterType[]).map((f) => (
          <button
            key={f}
            disabled={filter === f}
            onClick={() => dispatch(setFilter(f))}
            className={`btn-secondary ${filter === f ? "bg-brand-100 text-brand-700 border border-brand-200" : ""}`}
          >
            {f.replace("_", " ")}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterNotes;
