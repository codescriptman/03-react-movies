import { fetchMovies } from "../../services/movieService";
import SearchBar from "../SearchBar/SearchBar";
import toast, { Toaster } from "react-hot-toast";
import css from "./App.module.css";
import MovieGrid from "../MovieGrid/MovieGrid";
import { useState } from "react";
import type { Movie } from "../../types/movie";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

export default function App() {
  const handleSearch = async (query: string) => {
    setIsLoading(!isLoading);
    const response = await fetchMovies(query);
    if (!response || response.length === 0) {
      toast.error("No movies found for your request.", {
        toasterId: "empty-array",
      });
      setError(true);
    } else {
      setError(false);
    }
    setIsLoading(isLoading);
    setMovies(response || []);
  };

  const handleSelect = (event: React.MouseEvent<HTMLElement>) => {
    const movieId = Number(event.currentTarget.dataset.id);
    movies.find((movie) => {
      if (movie.id === movieId) {
        setMovie(movie);
      }
    });
    setModal(true);
  };

  const handleModal = () => {
    setModal(!modal);
  };

  const [movies, setMovies] = useState<Movie[]>([]);
  const [movie, setMovie] = useState<Movie>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [modal, setModal] = useState<boolean>(false);

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      <Toaster toasterId="empty-array" />
      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage />
      ) : (
        <MovieGrid movies={movies} onSelect={handleSelect} />
      )}
      {modal && <MovieModal movie={movie!} onClose={handleModal} />}
    </div>
  );
}
