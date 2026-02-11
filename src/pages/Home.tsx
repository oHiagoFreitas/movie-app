import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { Movie } from "../types/movie";

//COMPONENTES
import Header from "../components/GlobalComponents/Header";
import Footer from "../components/GlobalComponents/Footer";
import SearchBar from "../components/HomeComponents/SearchBar";
import EmptyState from "../components/GlobalComponents/EmptyState";
import LoadingSpinner from "../components/GlobalComponents/LoadingSpinner";
import NotFound from "../components/GlobalComponents/NotFound";

export default function Home() {
  const { t } = useTranslation();
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);

  function handleSearchStateChange(
    hasSearched: boolean,
    isLoading: boolean,
    searchMovies: Movie[]
  ) {
    setSearched(hasSearched);
    setLoading(isLoading);
    setMovies(searchMovies);
  }

  return (
    <div className="page-wrapper">
      <div className="container app-wrapper">
        <Header />

        <main className="home-main">
          <h1 className="home-title">{t("home.title")}</h1>

          <SearchBar onSearchStateChange={handleSearchStateChange} />

          {!searched && (
            <p className="home-message">
              <EmptyState />
            </p>
          )}
          {loading && <LoadingSpinner />}
          {!loading && searched && movies.length === 0 && <NotFound />}
        </main>
      </div>

      <Footer />
    </div>
  );
}
