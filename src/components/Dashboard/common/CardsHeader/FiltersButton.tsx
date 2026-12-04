import type { MouseEventHandler } from "react";
import { useTranslation } from "react-i18next";
import { FadersIcon } from "@phosphor-icons/react";
import { Button } from "../../../core/buttons";

interface Props {
  panelId: string;
  isFiltersOpen: boolean;
  onToggle: MouseEventHandler<HTMLButtonElement>;
}

export default function FiltersButton({ panelId, isFiltersOpen, onToggle }: Props) {
  const { t } = useTranslation();

  return (
    <Button
      inline
      aria={{
        controls: panelId,
        expanded: isFiltersOpen,
      }}
      Icon={FadersIcon}
      label={t("dashboard.filters.button")}
      onClick={onToggle}
    />
  );
}
