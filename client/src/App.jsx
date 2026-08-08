import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/movies";

function App() {
  const [movies, setMovies] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    language: "",
    price: "",
    duration: "",
  });

  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");

  const [message, setMessage] = useState("");

  const fetchMovies = async () => {
    try {
      const response = await axios.get(API_URL);

      setMovies(response.data);
    } catch (error) {
      console.error(error);

      setMessage("Unable to connect to server");
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // CREATE / UPDATE
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);

        setMessage("Movie updated successfully 🎬");
      } else {
        await axios.post(API_URL, formData);

        setMessage("Movie added successfully 🎉");
      }

      resetForm();

      fetchMovies();
    } catch (error) {
      console.error(error);

      setMessage("Something went wrong");
    }
  };

  const editMovie = (movie) => {
    setEditingId(movie.id);

    setFormData({
      title: movie.title,
      genre: movie.genre,
      language: movie.language,
      price: movie.price,
      duration: movie.duration,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteMovie = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);

      setMessage("Movie deleted successfully 🗑️");

      fetchMovies();
    } catch (error) {
      console.error(error);

      setMessage("Unable to delete movie");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      genre: "",
      language: "",
      price: "",
      duration: "",
    });

    setEditingId(null);
  };

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="app">
      {/* NAVBAR */}

      <nav className="navbar">
        <div className="logo">
          🎬 <span>CineBook</span>
        </div>

        <div className="nav-links">
          <a href="#movies">Movies</a>
          <a href="#manage">Manage</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* HERO */}

      <section className="hero">
        <div className="hero-content">
          <p className="small-title">YOUR MOVIE. YOUR EXPERIENCE.</p>

          <h1>
            Experience Cinema
            <span> Like Never Before.</span>
          </h1>

          <p>
            Discover the latest blockbusters, manage your movie collection and
            create your perfect cinema experience.
          </p>

          <a href="#movies" className="hero-button">
            Explore Movies
          </a>
        </div>

        <div className="hero-poster">
          <div className="poster-card">
            <div className="poster-symbol">🎬</div>

            <h2>
              NOW
              <br />
              SHOWING
            </h2>

            <p>BOOK YOUR SEAT</p>
          </div>
        </div>
      </section>

      {/* STATUS MESSAGE */}

      {message && (
        <div className="message">
          {message}

          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      {/* MOVIES */}

      <section className="movies-section" id="movies">
        <div className="section-heading">
          <div>
            <p className="section-label">NOW SHOWING</p>

            <h2>Featured Movies</h2>
          </div>

          <div className="search-box">
            🔍
            <input
              type="text"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <div className="movie-poster">
                <span className="poster-number">
                  {String(movie.id).padStart(2, "0")}
                </span>

                <div className="film-icon">🎞️</div>

                <div className="poster-title">{movie.title}</div>
              </div>

              <div className="movie-info">
                <h3>{movie.title}</h3>

                <div className="movie-meta">
                  <span>{movie.genre}</span>

                  <span>•</span>

                  <span>{movie.language}</span>

                  <span>•</span>

                  <span>{movie.duration}</span>
                </div>

                <div className="movie-bottom">
                  <div className="price">₹{movie.price}</div>

                  <div className="actions">
                    <button className="edit" onClick={() => editMovie(movie)}>
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => deleteMovie(movie.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <div className="empty">
            <div>🎬</div>

            <h3>No movies found</h3>

            <p>Try another search or add a new movie.</p>
          </div>
        )}
      </section>

      {/* CRUD MANAGEMENT */}

      <section className="manage-section" id="manage">
        <div className="form-container">
          <div className="form-heading">
            <p className="section-label">
              {editingId ? "UPDATE MOVIE" : "MOVIE MANAGEMENT"}
            </p>

            <h2>{editingId ? "Edit Movie" : "Add New Movie"}</h2>

            <p>
              {editingId
                ? "Update the selected movie details."
                : "Add a new movie to your cinema collection."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="input-group">
                <label>Movie Title</label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter movie title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Genre</label>

                <select
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select genre</option>

                  <option>Action</option>

                  <option>Sci-Fi</option>

                  <option>Drama</option>

                  <option>Comedy</option>

                  <option>Thriller</option>

                  <option>Animation</option>
                </select>
              </div>

              <div className="input-group">
                <label>Language</label>

                <input
                  type="text"
                  name="language"
                  placeholder="English"
                  value={formData.language}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Ticket Price</label>

                <input
                  type="number"
                  name="price"
                  placeholder="250"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Duration</label>

                <input
                  type="text"
                  name="duration"
                  placeholder="2h 30m"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-buttons">
              <button type="submit" className="primary-button">
                {editingId ? "Update Movie" : "Add Movie"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}

      <footer id="about">
        <div className="footer-logo">🎬 CineBook</div>

        <p>
          A Movie Ticket Booking System powered by React, Express and Node.js.
        </p>

        <div className="footer-tech">
          <span>React</span>
          <span>Express</span>
          <span>Node.js</span>
          <span>FS Module</span>
        </div>

        <p className="copyright">© 2026 CineBook. Academic Project.</p>
      </footer>
    </div>
  );
}

export default App;
