import { useNavigate } from "react-router-dom";
import type { Movie } from "../../types/movie";

interface MovieDropdownProps {
  movies: Movie[];
  onMovieSelect: () => void;
  onTitleSelect: (title: string) => void;
}

export default function MovieDropdown({
  movies,
  onMovieSelect,
  onTitleSelect,
}: MovieDropdownProps) {
  const navigate = useNavigate();

  if (movies.length === 0) return null;

  return (
    <div className="dropdown">
      <ul className="dropdown-list">
        {movies.map((movie) => (
          <li
            key={movie.imdbID}
            className="dropdown-item"
            onClick={() => {
              navigate(`/movie/${movie.imdbID}`);
              onMovieSelect();
              onTitleSelect(movie.Title);
            }}
          >
            <img src={movie.Poster} alt={movie.Title} className="dropdown-item-poster" />
            <p className="dropdown-item-text">
              {movie.Title} ({movie.Year})
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
