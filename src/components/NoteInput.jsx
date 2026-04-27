import React, { useState } from "react";
import { addNote } from "../utils/network-data";
import { useNavigate } from "react-router-dom";

function NoteInput() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const navigate = useNavigate();
  const onTitleChangeEventHandler = (event) => {
    setTitle(event.target.value);
  };

  const onBodyInputHandler = (event) => {
    setBody(event.target.innerText);
  };

  const onSubmitEventHandler = async (event) => {
    event.preventDefault();
    const res = await addNote({ title, body });
    if (res.error) {
      alert("Gagal Menambahkan Catatan");
      return;
    }

    setTitle("");
    setBody("");
    navigate("/");
  };

  return (
    <form className="note-input" onSubmit={onSubmitEventHandler}>
      <input
        type="text"
        placeholder="Tambahkan judul..."
        value={title}
        onChange={onTitleChangeEventHandler}
        required
      />

      <div
        className="add-new-page__input__body"
        data-placeholder="Catatan hari ini..."
        contentEditable
        suppressContentEditableWarning={true}
        onInput={onBodyInputHandler}
      />

      <button type="submit">Simpan Catatan</button>
    </form>
  );
}

export default NoteInput;
