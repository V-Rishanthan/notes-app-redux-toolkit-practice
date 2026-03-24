import AddNoteForm from "./components/AddNoteForm";
import FilterNotes from "./components/FilterNotes";
import NotesList from "./components/NotesList";

const App = () => {
  return (
    <main className="container">
      <section className="card">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800">Notes App</h1>
          <p className="mt-2 text-slate-600">
            Light theme productivity dashboard for quick note tracking.
          </p>
        </header>

        <div className="space-y-6">
          <AddNoteForm />
          <FilterNotes />
          <NotesList />
        </div>
      </section>
    </main>
  );
};

export default App;
