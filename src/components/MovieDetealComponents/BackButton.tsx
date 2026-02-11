import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import BackArrow from "../../assets/BackArrow_MA.svg";

export default function BackButton() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <button className="back-button marginTop-3" onClick={() => navigate(-1)}>
      <img src={BackArrow} alt="" className="back-button-icon" />
      {t("movieDetail.backButton")}
    </button>
  );
}
