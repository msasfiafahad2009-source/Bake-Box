import { useState, useEffect } from "react";

function NoteBox() {
  const [note, setNote] = useState(() => {
    return localStorage.getItem("bakebox-note") || "";
  });

  useEffect(() => {
    localStorage.setItem("bakebox-note", note);
  }, [note]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task 4: Bake Box Note</h2>
      <textarea
        rows="4"
        cols="40"
        placeholder="Write your baking note here..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <p>Characters: {note.length}</p>
      <button onClick={() => setNote("")}>Clear Note</button>
    </div>
  );
}

export default NoteBox;