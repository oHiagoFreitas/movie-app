import { useTranslation } from "react-i18next";

interface Rating {
  Source: string;
  Value: string;
}

interface MovieRatingsProps {
  ratings?: Rating[];
}

export default function MovieRatings({ ratings }: MovieRatingsProps) {
  const { t } = useTranslation();

  return (
    <div className="ratings-section">
      <h3>{t("movieDetail.ratings")}</h3>
      {ratings && ratings.length > 0 ? (
        <ul className="ratings-list">
          {ratings.map((rating) => (
            <li key={rating.Source}>
              <span className="lead">{rating.Source}</span>
              <span className="value">{rating.Value}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>{t("movieDetail.noRatings")}</p>
      )}
    </div>
  );
}
