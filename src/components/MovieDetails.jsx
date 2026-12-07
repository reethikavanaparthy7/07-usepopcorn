import { useEffect, useState } from "react";
import UsePopcorn from "../services";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";
import StarRating from "./StarRating";
import useKey from "../hooks/useKey";
function MovieDetails({ selectedMovie, onCloseMovie, watched, onAddWatch }) {
  const [movie, setMovie] = useState({
    Title: "Inception",
    Year: "2010",
    Rated: "PG-13",
    Released: "16 Jul 2010",
    Runtime: "148 min",
    Genre: "Adventure, Sci-Fi, Thriller",
    Director: "Christopher Nolan",
    Writer: "Christopher Nolan",
    Actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO, but his tragic past may doom the project and his team to disaster.",
    Language: "English, Japanese, French",
    Country: "United Kingdom, United States",
    Awards: "Won 4 Oscars. 160 wins & 220 nominations total",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg",
    Ratings: [
      {
        Source: "Internet Movie Database",
        Value: "8.8/10",
      },
      {
        Source: "Rotten Tomatoes",
        Value: "86%",
      },
      {
        Source: "Metacritic",
        Value: "74/100",
      },
    ],
    Metascore: "74",
    imdbRating: "8.8",
    imdbVotes: "2,877,173",
    imdbID: "tt1375666",
    Type: "movie",
    DVD: "N/A",
    BoxOffice: "$292,587,330",
    Production: "N/A",
    Website: "N/A",
    Response: "True",
  });
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const usePopcorn = new UsePopcorn();
  useKey("Escape", onCloseMovie, "keydown");
  // useEffect(() => {
  //   let AddEscapHandler = (e) => {
  //     if (e.code == "Escape") onCloseMovie();b
  //   };
  //   document.addEventListener("keydown", AddEscapHandler);
  //   return () => {
  //     document.removeEventListener("keydown", AddEscapHandler);
  //   };
  // }, []);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setError("");
        setLoading(true);
        const data = await usePopcorn.fetchMovieDetails(selectedMovie);
        document.title = data.Title;
        setMovie(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieDetails();
    return () => {
      document.title = "";
    };
  }, [selectedMovie]);

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors = [],
    Director: director,
    Genre: genre,
  } = movie;
  const [rating, setRating] = useState(0);
  const addToWatchList = () => {
    let movieDetails = {
      imdbID: selectedMovie,
      Title: title,
      Year: year,
      Poster: poster,
      runtime,
      imdbRating,
      userRating: rating,
    };
    onAddWatch(movieDetails);
  };
  return (
    <>
      {isLoading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && (
        <div className="details">
          <header>
            <button className="btn-back" onClick={onCloseMovie}>
              &larr;
            </button>
            <img src={poster} alt={`Poster of ${movie} movie`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐️</span>
                {imdbRating} IMDb rating
              </p>
            </div>
          </header>

          <section>
            <div className="rating">
              <StarRating
                rating={rating}
                style={{ color: "yellow", fontSize: "6rem", cursor: "pointer" }}
                handleSubmit={(rating) => {
                  setRating(rating);
                }}
              />
              {rating ? (
                <button className="btn-add" onClick={addToWatchList}>
                  Add To WatchList
                </button>
              ) : null}
            </div>
            <i>{plot}</i>
            <i>Starring {`${actors}`}</i>
            <i>Directed by {`${director}`}</i>
          </section>
        </div>
      )}
    </>
  );
}

export default MovieDetails;
