import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  const API_KEY = "b9d898dc";

  useEffect(() => {
    fetchMovie();
  }, []);

  const fetchMovie = async () => {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`,
    );

    const data = await response.json();

    setMovie(data);
  };

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div>
      <img src={movie.Poster} alt={movie.Title} />

      <h1>{movie.Title}</h1>

      <p>Year: {movie.Year}</p>

      <p>Genre: {movie.Genre}</p>

      <p>Director: {movie.Director}</p>

      <p>Actors: {movie.Actors}</p>

      <p>{movie.Plot}</p>
    </div>
  );
}

export default MovieDetails;
