import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getNote } from "../utils/network-data";
import parser from "html-react-parser";
import { getActiveNotes } from "../utils/network-data";

function DetailPage() {
  const { id } = useParams();
  const [note, setNote] = useState([]);

  const getDetail = async () => {
    const res = await getNote(id);
    if (res.error) return;
    setNote(res.data);
  };
  useEffect(() => {
    getDetail();
  }, []);

  if (!note) {
    return (
      <section>
        <p>Catatan tidak ditemukan!</p>
        <Link to="/">Kembali ke Beranda</Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/" style={{ display: "inline-block", marginBottom: "20px" }}>
        &larr; Kembali ke Beranda
      </Link>
      <h2 style={{ fontSize: "32px", marginBottom: "5px" }}>{note.title}</h2>
      <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
        Dibuat pada: {new Date(note.createdAt).toLocaleString("id-ID")}
      </p>

      <div className="note-detail-body">{note.body}</div>
    </section>
  );
}

export default DetailPage;
