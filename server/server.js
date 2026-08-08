const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "movies.json");

function readMovies() {
  const data = fs.readFileSync(filePath, "utf8");

  if (!data.trim()) {
    return [];
  }

  return JSON.parse(data);
}

function writeMovies(movies) {
  fs.writeFileSync(filePath, JSON.stringify(movies, null, 2), "utf8");
}

app.get("/", (req, res) => {
  res.json({
    message: "Movie Ticket Booking API is running",
  });
});

app.get("/api/movies", (req, res) => {
  try {
    const movies = readMovies();

    res.json(movies);
  } catch (error) {
    res.status(500).json({
      message: "Error reading movies",
      error: error.message,
    });
  }
});

app.get("/api/movies/:id", (req, res) => {
  try {
    const movies = readMovies();

    const id = Number(req.params.id);

    const movie = movies.find((m) => m.id === id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({
      message: "Error reading movie",
      error: error.message,
    });
  }
});

app.post("/api/movies", (req, res) => {
  try {
    const movies = readMovies();

    const { title, genre, language, price, duration } = req.body;

    if (!title || !genre || !language || !price || !duration) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const newMovie = {
      id:
        movies.length > 0
          ? Math.max(...movies.map((movie) => movie.id)) + 1
          : 1,

      title,
      genre,
      language,
      price: Number(price),
      duration,
    };

    movies.push(newMovie);

    writeMovies(movies);

    res.status(201).json({
      message: "Movie added successfully",
      movie: newMovie,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding movie",
      error: error.message,
    });
  }
});

app.put("/api/movies/:id", (req, res) => {
  try {
    const movies = readMovies();

    const id = Number(req.params.id);

    const movieIndex = movies.findIndex((movie) => movie.id === id);

    if (movieIndex === -1) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    const { title, genre, language, price, duration } = req.body;

    movies[movieIndex] = {
      id,
      title,
      genre,
      language,
      price: Number(price),
      duration,
    };

    writeMovies(movies);

    res.json({
      message: "Movie updated successfully",
      movie: movies[movieIndex],
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating movie",
      error: error.message,
    });
  }
});

app.delete("/api/movies/:id", (req, res) => {
  try {
    const movies = readMovies();

    const id = Number(req.params.id);

    const movieIndex = movies.findIndex((movie) => movie.id === id);

    if (movieIndex === -1) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    const deletedMovie = movies.splice(movieIndex, 1)[0];

    writeMovies(movies);

    res.json({
      message: "Movie deleted successfully",
      movie: deletedMovie,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting movie",
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
