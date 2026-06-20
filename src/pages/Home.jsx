import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

function Home() {
  const [search, setSearch] = useState("Batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "b9d898dc";

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`,
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error);
      }
    } catch {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div>
      <h1>Movie Search App</h1>

      <input
        type="text"
        placeholder="Search Movie"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={fetchMovies}>Search</button>

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      <div className="movies">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
