import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteNote, getNote } from "../utils/network-data";
import parser from "html-react-parser";
import { addNote, getActiveNotes } from "../utils/network-data";
import useAuth from "../hook/useAuth";

function HomePage() {
  const [notes, setNotes] = useState([]);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const getNotes = async () => {
    const res = await getActiveNotes();
    if (res.error) return;
    setNotes(res.data);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const onDeleteHandler = async (id) => {
    const res = await deleteNote(id);
    if (res.error) {
      alert("Gagal menghapus catatan");
    }
    getNotes();
  };

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <section>
      <h2>Daftar Catatan Aktif</h2>
      <Link to="/notes/new">
        <button style={{ marginBottom: "20px" }}>+ Tambah Catatan Baru</button>
      </Link>
      <button onClick={handleLogout}>Logout</button>
      {notes.length === 0 ? (
        <p style={{ marginTop: "20px", color: "#6b7280" }}>
          Tidak ada catatan aktif
        </p>
      ) : (
        <div className="note-list">
          {notes.map((note) => (
            <div key={note.id} className="note-item">
              <h3>
                <Link to={`/notes/${note.id}`}>{note.title}</Link>
              </h3>
              <p style={{ fontSize: "13px", color: "#6b7280" }}>
                {new Date(note.createdAt).toLocaleDateString("id-ID", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>

              <div className="note-body-preview">{parser(note.body)}</div>

              <button onClick={() => onDeleteHandler(note.id)}>
                Hapus Catatan
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default HomePage;
