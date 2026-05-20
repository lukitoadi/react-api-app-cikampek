import { useState } from "react";
import axios from "axios";
import "./AddPostForm.css";

export default function AddPostForm() {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    userId: 1,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setMessage(null);
    setResult(null);

    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          title: formData.title,
          body: formData.body,
          userId: Number(formData.userId),
        }
      );

      setMessage({
        type: "success",
        text: "Data berhasil dikirim ke backend!",
      });

      setResult(response.data);

      setFormData({
        title: "",
        body: "",
        userId: 1,
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: "Gagal mengirim data!",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="form-card">
        <div className="header">
          <span className="badge">POST API</span>
          <h1>Praktikum 2</h1>
          <h2>Mengirim Data ke Backend</h2>
          <p>
            Form ini digunakan untuk mengirim data baru ke backend menggunakan
            method <b>POST</b> dengan Axios.
          </p>
        </div>

        {message && (
          <div className={`alert ${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <label>Judul Postingan</label>
            <input
              type="text"
              name="title"
              placeholder="Contoh: Belajar React API"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Isi Postingan</label>
            <textarea
              name="body"
              placeholder="Tulis isi postingan di sini..."
              value={formData.body}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>User ID</label>
            <input
              type="number"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Mengirim Data..." : "Simpan Data"}
          </button>
        </form>

        {result && (
          <div className="result-box">
            <h3>Response dari Backend</h3>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}