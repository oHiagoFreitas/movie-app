import { useTranslation } from "react-i18next";

interface MovieInfoProps {
  title: string;
  year: string;
  runtime: string;
  actors: string;
}

export default function MovieInfo({ title, year, runtime, actors }: MovieInfoProps) {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{title}</h1>
      <ul className="details">
        <li>
          <p>
            {t("movieDetail.year")}: {year}
          </p>
        </li>
        <li>
          <p>
            {t("movieDetail.duration")}: {runtime}
          </p>
        </li>
        <li>
          <p>
            {t("movieDetail.actors")}: {actors}
          </p>
        </li>
      </ul>
    </div>
  );
}
