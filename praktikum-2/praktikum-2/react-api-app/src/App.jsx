import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    userId: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setMessage('');
    setResult(null);

    try {
      const response = await axios.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
          title: formData.title,
          body: formData.body,
          userId: Number(formData.userId),
        }
      );

      setMessage('Data berhasil dikirim ke backend!');
      setResult(response.data);

      setFormData({
        title: '',
        body: '',
        userId: '',
      });
    } catch (error) {
      setMessage('Data gagal dikirim. Periksa koneksi internet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <div className="wrapper">
        <div className="hero">
          <div className="hero-badge">ReactJS • Integrasi API</div>
          <h1>Praktikum 2</h1>
          <p>Mengirim Data ke Backend Menggunakan Method POST</p>
        </div>

        <div className="content-card">
          <div className="info-box">
            <h2>Form Pengiriman Data</h2>
            <p>
              Isi form di bawah ini untuk mengirim data baru ke API
              JSONPlaceholder menggunakan Axios.
            </p>
          </div>

          {message && (
            <div className={message.includes('berhasil') ? 'alert success' : 'alert error'}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Judul</label>
              <input
                type="text"
                name="title"
                placeholder="Contoh: Belajar Integrasi API"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Isi Konten</label>
              <textarea
                name="body"
                placeholder="Contoh: Praktikum ini membahas cara mengirim data ke backend menggunakan Axios."
                value={formData.body}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>User ID</label>
              <input
                type="number"
                name="userId"
                placeholder="Contoh: 1"
                value={formData.userId}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Mengirim Data...' : 'Kirim Data'}
            </button>
          </form>

          {result && (
            <div className="result-card">
              <h3>Data yang Berhasil Dikirim</h3>

              <div className="result-grid">
                <div>
                  <span>ID</span>
                  <p>{result.id}</p>
                </div>

                <div>
                  <span>User ID</span>
                  <p>{result.userId}</p>
                </div>
              </div>

              <div className="result-detail">
                <span>Judul</span>
                <p>{result.title}</p>
              </div>

              <div className="result-detail">
                <span>Isi Konten</span>
                <p>{result.body}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;