import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer>
      <ul>
        <li>{t("footer.terms")}</li>
        <li>{t("footer.cookies")}</li>
      </ul>
    </footer>
  );
}
