import { useEffect, useState } from "react";
import API from "./services/api";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  //  Get all notes
  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  //  Add note
  const handleNoteAdded = (newNote) => {
    setNotes((prev) => [...prev, newNote]);
  };

  // Delete note
  const handleDelete = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Update note
  const handleUpdate = async (updatedNote) => {
    try {
      const res = await API.put(`/notes/${updatedNote.id}`, updatedNote);

      setNotes((prev) =>
        prev.map((note) => (note.id === updatedNote.id ? res.data : note)),
      );
    } catch (err) {
      console.error(err);
    }
  };

  //  Search filter
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="container">
      <h1 className="title">Notes App</h1>

      {/* Add Note */}
      <NoteForm onNoteAdded={handleNoteAdded} />

      {/*  Search Input */}
      <input
        type="text"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Notes List */}
      <NoteList
        notes={filteredNotes}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  );
}

export default App;
