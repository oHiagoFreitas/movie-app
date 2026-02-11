import { useTranslation } from "react-i18next";

export default function EmptyState() {
  const { t } = useTranslation();
  return <>{t("home.emptyState")}</>;
}
