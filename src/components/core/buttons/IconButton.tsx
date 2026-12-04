"use client";
import styled from "styled-components";
import { Icon } from "@phosphor-icons/react";
import { Ref } from "react";
import { Color } from "@/types/Color";

type IconButtonProps = {
  color?: Color;
  aria: {
    label: string;
    controls?: string;
    expanded?: boolean;
  };
  ref?: Ref<HTMLButtonElement>;
  selected?: boolean;
  Icon: Icon;
  onClick?: () => void;
};

export const IconButton = ({
  color = "lavender",
  aria: { label, controls, expanded },
  ref,
  selected = false,
  Icon,
  onClick,
}: IconButtonProps) => {
  return (
    <Button
      type="button"
      $color={color}
      aria-label={label}
      aria-controls={controls}
      aria-expanded={expanded}
      ref={ref}
      $selected={selected}
      onClick={() => onClick && onClick()}
    >
      <Icon aria-hidden weight="bold" />
    </Button>
  );
};

const Button = styled.button<{ $color: Color; $selected: boolean }>`
  display: -webkit-flex;
  display: flex;
  flex-shrink: 0;
  justify-content: center;
  align-items: center;
  width: var(--field-size);
  height: var(--field-size);
  background-color: ${({ $color, $selected }) =>
    $selected
      ? $color === "lavender"
        ? "var(--medium-lavender)"
        : $color === "mint"
          ? "var(--medium-mint)"
          : "var(--medium-blue)"
      : $color === "lavender"
        ? "var(--lavender)"
        : $color === "mint"
          ? "var(--mint)"
          : "var(--blue)"};
  border-radius: var(--pill-field-border-radius);

  &:hover,
  &:active,
  &:focus-visible {
    background-color: ${({ $color }) =>
      $color === "lavender"
        ? "var(--medium-lavender)"
        : $color === "mint"
          ? "var(--medium-mint)"
          : "var(--medium-blue)"};
  }

  > svg {
    width: var(--field-icon-size);
    height: var(--field-icon-size);
    fill: var(--white);
  }
`;
