import { useTranslation } from "react-i18next";

interface NotFoundProps {
  message?: string;
}

export default function NotFound({ message }: NotFoundProps) {
  const { t } = useTranslation();
  return <p>{message || t("home.notFound")}</p>;
}
