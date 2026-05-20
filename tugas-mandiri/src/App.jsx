import { useEffect, useMemo, useState } from 'react';
import './App.css';

function App() {
  const [characters, setCharacters] = useState([]);
  const [locations, setLocations] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [speciesFilter, setSpeciesFilter] = useState('All');
  const [activeMenu, setActiveMenu] = useState('characters');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const getData = async () => {
    setLoading(true);
    setError('');

    try {
      const characterResponse = await fetch('https://rickandmortyapi.com/api/character');
      const locationResponse = await fetch('https://rickandmortyapi.com/api/location');

      if (!characterResponse.ok || !locationResponse.ok) {
        throw new Error('Gagal mengambil data dari API');
      }

      const characterData = await characterResponse.json();
      const locationData = await locationResponse.json();

      setCharacters(characterData.results);
      setLocations(locationData.results);
    } catch (err) {
      setError('Data gagal dimuat. Periksa koneksi internet kamu lalu coba refresh.');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredCharacters = useMemo(() => {
    return characters.filter((character) => {
      const matchSearch = character.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'All' || character.status === statusFilter;
      const matchSpecies = speciesFilter === 'All' || character.species === speciesFilter;

      return matchSearch && matchStatus && matchSpecies;
    });
  }, [characters, search, statusFilter, speciesFilter]);

  const totalAlive = characters.filter((item) => item.status === 'Alive').length;
  const totalDead = characters.filter((item) => item.status === 'Dead').length;
  const totalUnknown = characters.filter((item) => item.status === 'unknown').length;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo-box">
          <div className="logo-icon">RM</div>
          <div>
            <h2>API Lab</h2>
            <p>Mini Dashboard</p>
          </div>
        </div>

        <button
          className={activeMenu === 'characters' ? 'menu active' : 'menu'}
          onClick={() => setActiveMenu('characters')}
        >
          Karakter
        </button>

        <button
          className={activeMenu === 'locations' ? 'menu active' : 'menu'}
          onClick={() => setActiveMenu('locations')}
        >
          Lokasi
        </button>

        <button
          className={activeMenu === 'criteria' ? 'menu active' : 'menu'}
          onClick={() => setActiveMenu('criteria')}
        >
          Kriteria Tugas
        </button>
      </aside>

      <main className="main-content">
        <section className="hero">
          <div>
            <span className="label">React Mini Dashboard</span>
            <h1>Rick & Morty API Dashboard</h1>
            <p>
              Website ini mengambil data dari 2 endpoint API publik, menampilkan data
              dalam bentuk card, memiliki fitur pencarian, filter kategori, loading,
              error handling, dan tampilan responsif.
            </p>

            <div className="hero-actions">
              <button className="primary-btn" onClick={getData}>
                Refresh Data
              </button>

              <a
                className="secondary-btn"
                href="https://rickandmortyapi.com/"
                target="_blank"
                rel="noreferrer"
              >
                Lihat API
              </a>
            </div>
          </div>

          <div className="hero-card">
            <h3>Total Data</h3>
            <strong>{characters.length + locations.length}</strong>
            <p>Gabungan data karakter dan lokasi</p>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card blue">
            <p>Endpoint 1</p>
            <h2>{characters.length}</h2>
            <span>Data Karakter</span>
          </div>

          <div className="stat-card purple">
            <p>Endpoint 2</p>
            <h2>{locations.length}</h2>
            <span>Data Lokasi</span>
          </div>

          <div className="stat-card green">
            <p>Alive</p>
            <h2>{totalAlive}</h2>
            <span>Karakter hidup</span>
          </div>

          <div className="stat-card red">
            <p>Dead</p>
            <h2>{totalDead}</h2>
            <span>Karakter mati</span>
          </div>

          <div className="stat-card dark">
            <p>Unknown</p>
            <h2>{totalUnknown}</h2>
            <span>Status tidak diketahui</span>
          </div>
        </section>

        {activeMenu === 'characters' && (
          <>
            <section className="tools-panel">
              <div className="search-box">
                <label>Pencarian Karakter</label>
                <input
                  type="text"
                  placeholder="Cari nama karakter, contoh: Rick..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="filter-box">
                <label>Filter Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">Semua Status</option>
                  <option value="Alive">Alive</option>
                  <option value="Dead">Dead</option>
                  <option value="unknown">Unknown</option>
                </select>
              </div>

              <div className="filter-box">
                <label>Filter Species</label>
                <select
                  value={speciesFilter}
                  onChange={(e) => setSpeciesFilter(e.target.value)}
                >
                  <option value="All">Semua Species</option>
                  <option value="Human">Human</option>
                  <option value="Alien">Alien</option>
                </select>
              </div>
            </section>

            <section className="section-title">
              <h2>Daftar Karakter</h2>
              <p>
                Menampilkan {filteredCharacters.length} karakter berdasarkan search dan filter.
              </p>
            </section>

            {loading && (
              <div className="loading-box">
                <div className="spinner"></div>
                <h2>Loading data...</h2>
                <p>Mohon tunggu, data sedang diambil dari API.</p>
              </div>
            )}

            {error && (
              <div className="error-box">
                <h2>Terjadi Error</h2>
                <p>{error}</p>
                <button onClick={getData}>Coba Lagi</button>
              </div>
            )}

            {!loading && !error && (
              <section className="character-grid">
                {filteredCharacters.map((character) => (
                  <article className="character-card" key={character.id}>
                    <div className="image-wrapper">
                      <img src={character.image} alt={character.name} />
                      <span className={`status-badge ${character.status.toLowerCase()}`}>
                        {character.status}
                      </span>
                    </div>

                    <div className="card-content">
                      <h3>{character.name}</h3>

                      <div className="info-row">
                        <span>Species</span>
                        <strong>{character.species}</strong>
                      </div>

                      <div className="info-row">
                        <span>Gender</span>
                        <strong>{character.gender}</strong>
                      </div>

                      <div className="info-row">
                        <span>Origin</span>
                        <strong>{character.origin.name}</strong>
                      </div>

                      <div className="info-row">
                        <span>Location</span>
                        <strong>{character.location.name}</strong>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </>
        )}

        {activeMenu === 'locations' && (
          <>
            <section className="section-title">
              <h2>Daftar Lokasi</h2>
              <p>Data ini berasal dari endpoint kedua yaitu Location API.</p>
            </section>

            {loading && (
              <div className="loading-box">
                <div className="spinner"></div>
                <h2>Loading data lokasi...</h2>
              </div>
            )}

            {error && (
              <div className="error-box">
                <h2>Terjadi Error</h2>
                <p>{error}</p>
              </div>
            )}

            {!loading && !error && (
              <section className="location-grid">
                {locations.map((location) => (
                  <article className="location-card" key={location.id}>
                    <div className="location-icon">🌎</div>
                    <h3>{location.name}</h3>

                    <p>
                      <strong>Type:</strong> {location.type}
                    </p>

                    <p>
                      <strong>Dimension:</strong> {location.dimension}
                    </p>

                    <p>
                      <strong>Residents:</strong> {location.residents.length} orang
                    </p>
                  </article>
                ))}
              </section>
            )}
          </>
        )}

        {activeMenu === 'criteria' && (
          <section className="criteria-card">
            <h2>Kesesuaian dengan Kriteria Tugas</h2>

            <div className="criteria-list">
              <div>
                <span>✓</span>
                <p>Mengambil data minimal 2 endpoint berbeda</p>
              </div>

              <div>
                <span>✓</span>
                <p>Menampilkan data dalam bentuk card/grid, bukan tabel</p>
              </div>

              <div>
                <span>✓</span>
                <p>Memiliki fitur pencarian berdasarkan nama karakter</p>
              </div>

              <div>
                <span>✓</span>
                <p>Memiliki fitur filter berdasarkan status dan species</p>
              </div>

              <div>
                <span>✓</span>
                <p>Ada loading state dan error handling</p>
              </div>

              <div>
                <span>✓</span>
                <p>Responsif dan mobile friendly</p>
              </div>

              <div>
                <span>✓</span>
                <p>Menggunakan CSS biasa melalui file App.css dan index.css</p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;