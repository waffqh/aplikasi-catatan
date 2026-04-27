import { Link } from "react-router-dom";
import NoteInput from "../components/NoteInput";

function AddPage() {

  return (
    <section>
      <Link to="/" style={{ display: "inline-block", marginBottom: "20px" }}>
        &larr; Kembali
      </Link>
      <h2 style={{ marginBottom: "20px" }}>Tambah Catatan Baru!</h2>
      <NoteInput />
    </section>
  );
}

export default AddPage;
