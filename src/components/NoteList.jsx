import NoteItem from "./NoteItem";

const NoteList = ({ notes, onDelete, onUpdate }) => {
  return (
    <div>
      <h2>All Notes</h2>

      {notes.length === 0 ? (
        <p>No notes available</p>
      ) : (
        notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))
      )}
    </div>
  );
};

export default NoteList;
