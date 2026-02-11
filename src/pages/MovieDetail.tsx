import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getMovieById } from "../api/omdb";
import type { MovieDetail as MovieType } from "../types/movie";

//Componentes
import Header from "../components/GlobalComponents/Header";
import Footer from "../components/GlobalComponents/Footer";
import BackButton from "../components/MovieDetealComponents/BackButton";
import LoadingSpinner from "../components/GlobalComponents/LoadingSpinner";
import NotFound from "../components/GlobalComponents/NotFound";
import MovieInfo from "../components/MovieDetealComponents/MovieInfo";
import MovieRatings from "../components/MovieDetealComponents/MovieRating";
import MoviePoster from "../components/MovieDetealComponents/MoviePoster";

export default function MovieDetail() {
  const { id } = useParams();
  const { t } = useTranslation();

  const [movie, setMovie] = useState<MovieType | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchMovie() {
      const data = await getMovieById(id!);

      if (data.Response === "False") {
        setNotFound(true);
      } else {
        setMovie(data);
      }

      setLoading(false);
    }

    fetchMovie();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (notFound) return <NotFound message={t("movieDetail.notFound")} />;

  return (
    <div className="page-wrapper">
      <Header />

      <div>
        <BackButton />
      </div>

      <div className="movie-detail">
        <div className="top-section">
          <div className="info">
            <MovieInfo
              title={movie?.Title || ""}
              year={movie?.Year || ""}
              runtime={movie?.Runtime || ""}
              actors={movie?.Actors || ""}
            />
            <MovieRatings ratings={movie?.Ratings} />
          </div>
          <MoviePoster poster={movie?.Poster || ""} title={movie?.Title || ""} />
        </div>
      </div>

      <Footer />
    </div>
  );
}
