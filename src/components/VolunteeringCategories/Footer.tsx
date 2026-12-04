import { ROUTES } from "@/constants/routes";
import { useTranslation } from "react-i18next";
import { LinkButton } from "../core/buttons";
import { BaseFooterContainer } from "../styled/container";

export default function Footer() {
  const {
    t,
    i18n: { language },
  } = useTranslation();

  return (
    <BaseFooterContainer id="footer-container">
      <LinkButton
        inline
        color="blue"
        href={ROUTES.volunteer(language)}
        label={t("website.volunteeringCategories.footerButton")}
      />
    </BaseFooterContainer>
  );
}
