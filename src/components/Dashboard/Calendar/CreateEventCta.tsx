import { LinkButton } from "@/components/core/buttons";
import { ROUTES } from "@/constants/routes";
import { useTranslation } from "react-i18next";

interface Props {
  date?: string | null;
}

export function CreateEventCta({ date }: Props) {
  const {
    t,
    i18n: { language },
  } = useTranslation();

  return <LinkButton inline href={ROUTES.calendarCreate(language, date)} label={t("dashboard.calendar.createEvent")} />;
}
