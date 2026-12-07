import { useState, useCallback, useEffect } from "react";
import NavBar from "./components/NavBar";
import MovieList from "./components/MovieList";
import WatchList from "./components/WatchList";
import UsePopcorn from "./services";
import ErrorMessage from "./components/ErrorMessage";
import Loader from "./components/Loader";
import useSessionStorage from "./hooks/useSessionStorage";
import MovieDetails from "./components/MovieDetails";
const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];
export default function App() {
  let usePopcorn = new UsePopcorn();
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useSessionStorage(tempWatchedData, "watched");
  const [loadingMovies, setLoadingMovies] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState();
  const selectMovieHandler = (id) => {
    setSelectedMovie(id);
  };
  const closeMovieHandler = () => {
    setSelectedMovie("");
  };
  const handleSearch = useCallback(async (query) => {
    if (query != "") {
      try {
        setError("");
        setLoadingMovies(true);
        closeMovieHandler();
        let data = await usePopcorn.fetchMovies(query);
        setMovies(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoadingMovies(false);
      }
    } else {
      setMovies([]);
    }
  }, []);
  const onAddWatch = (movieDetails) => {
    setWatched([...watched, movieDetails]);
    closeMovieHandler();
  };
  useEffect(() => {
    sessionStorage.setItem("watched", JSON.stringify(watched));
  }, [watched]);
  return (
    <>
      <NavBar handleSearch={handleSearch} movies={movies} />
      <main className="main">
        <Box>
          {loadingMovies && <Loader />}
          {!loadingMovies && !error && (
            <MovieList
              movies={movies}
              selectMovieHandler={selectMovieHandler}
            />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>
        <Box>
          {selectedMovie ? (
            <MovieDetails
              selectedMovie={selectedMovie}
              watched={watched}
              onAddWatch={onAddWatch}
              movie={{
                imdbID: "tt1375666",
                Title: "Inception",
                Year: "2010",
                Poster:
                  "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
              }}
              onCloseMovie={closeMovieHandler}
            />
          ) : (
            <WatchList watched={watched} />
          )}
        </Box>
      </main>
    </>
  );
}
const Box = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && children}
    </div>
  );
};
