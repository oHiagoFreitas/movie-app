import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from "react-i18next";
import { searchMovies } from "../../api/omdb";
import type { Movie } from "../../types/movie";
import SearchIcon from "../../assets/SearchIcon.svg";
import MovieDropdown from "./MovieDropdown";

interface SearchBarProps {
  onSearchStateChange: (hasSearched: boolean, isLoading: boolean, movies: Movie[]) => void; //callback
}

export default function SearchBar({ onSearchStateChange }: SearchBarProps) {
  const { t } = useTranslation();
  const [movies, setMovies] = useState<Movie[]>([]);

  const searchSchema = z.object({
    query: z
      .string()
      .max(50, t("home.errors.maxLength"))
      .refine((val) => !/[^a-zA-Z0-9\s\-']/.test(val), t("home.errors.specialChars")), //VALIDAÇÃO COM ZOD
  });

  type SearchFormData = z.infer<typeof searchSchema>;

  const {
    register,
    formState: { errors },
    setError,
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    mode: "onChange",
  });

  //função que fazer requisição a api
  async function handleSearch(value: string) {
    if (!value.trim()) {
      setMovies([]);
      onSearchStateChange(false, false, []);
      return;
    }

    onSearchStateChange(true, true, []);

    try {
      const data = await searchMovies(value);
      if (data.Response === "True") {
        setMovies(data.Search);
        onSearchStateChange(true, false, data.Search);
      } else {
        setMovies([]);
        onSearchStateChange(true, false, []);
      }
    } catch (error) {
      console.error("Erro ao buscar filmes:", error);
      setError("query", {
        type: "manual",
        message: t("home.errors.searchError"),
      });
      setMovies([]);
      onSearchStateChange(true, false, []);
    }
  }

  return (
    <div className="search-wrapper">
      <div className="input-container">
        <input
          {...register("query", {
            onChange: (e) => handleSearch(e.target.value),
          })}
          placeholder={t("home.searchPlaceholder")}
          className={`search-input ${errors.query ? "input-error" : ""}`}
          aria-invalid={errors.query ? "true" : "false"}
          aria-describedby={errors.query ? "search-error" : undefined}
        />
        <img src={SearchIcon} alt="Search" className="search-icon" />
      </div>

      {errors.query && (
        <p id="search-error" className="error-message" role="alert">
          {errors.query.message}
        </p>
      )}

      <MovieDropdown movies={movies} onMovieSelect={() => setMovies([])} onTitleSelect={() => {}} />
    </div>
  );
}
