import React from "react";
import "./Sideber.css";

function Sideber({
  onAddNote,
  notes,
  onDeleteNote,
  activeNote,
  setActiveNote,
}) {
  const sortedNotes = notes.sort((a, b) => b.modDate - a.modDate);

  return (
    <div className="app-sigeber">
      <div className="app-sideber-header">
        <h1>Memoアプリ</h1>
        <button onClick={onAddNote}>追加</button>
      </div>
      <div className="app-sideber-notes">
        {sortedNotes.map((note) => (
          <div
            className={`app-sideber-note ${note.id === activeNote && "active"}`}
            key={note.id}
            onClick={() => setActiveNote(note.id)}
          >
            <div className="app-sideber-title">
              <strong>{note.title}</strong>
              <button onClick={() => onDeleteNote(note.id)}>削除</button>
            </div>
            <p>{note.content}</p>
            <small>
              最終更新：
              {new Date(note.modDate).toLocaleDateString("ja-JP", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sideber;
