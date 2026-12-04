"use client";
import styled from "styled-components";
import { MouseEvent } from "react";
import { Color } from "@/types/Color";

type SecondaryButtonProps = {
  type?: "submit" | "button";
  color?: Color;
  inline?: boolean; // Without inline the button is 100% width
  aria?: {
    controls?: string;
    expanded?: boolean;
    describedBy?: string;
    pressed?: boolean;
  };
  label: string;
  disabled?: boolean;
  onClick?: (evt: MouseEvent<HTMLButtonElement>) => void;
};

export const SecondaryButton = ({
  type = "button",
  color = "lavender",
  inline = false,
  aria,
  label,
  disabled,
  onClick,
}: SecondaryButtonProps) => {
  return (
    <Button
      type={type}
      $color={color}
      $inline={inline}
      aria-controls={aria?.controls}
      aria-expanded={aria?.expanded}
      aria-describedby={aria?.describedBy}
      aria-pressed={aria?.pressed}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </Button>
  );
};

const Button = styled.button<{ $color: Color; $inline: boolean }>`
  display: ${({ $inline }) => ($inline ? "-webkit-inline-flex" : "-webkit-flex")};
  display: ${({ $inline }) => ($inline ? "inline-flex" : "flex")};
  justify-content: center;
  align-items: center;
  width: ${({ $inline }) => ($inline ? "auto" : "100%")};
  height: var(--field-size);
  padding-left: var(--large-spacing);
  padding-right: var(--large-spacing);
  background-color: transparent;
  border-width: var(--border-width);
  border-style: solid;
  border-color: ${({ $color }) =>
    $color === "lavender" ? "var(--lavender)" : $color === "mint" ? "var(--mint)" : "var(--blue)"};
  border-radius: var(--pill-field-border-radius);
  font-weight: var(--bold);
  color: ${({ $color }) =>
    $color === "lavender" ? "var(--lavender)" : $color === "mint" ? "var(--mint)" : "var(--blue)"};
  text-transform: capitalize;
  white-space: nowrap;

  &:hover,
  &:active,
  &:focus-visible {
    border-color: ${({ $color }) =>
      $color === "lavender"
        ? "var(--medium-lavender)"
        : $color === "mint"
          ? "var(--medium-mint)"
          : "var(--medium-blue)"};
    color: ${({ $color }) =>
      $color === "lavender"
        ? "var(--medium-lavender)"
        : $color === "mint"
          ? "var(--medium-mint)"
          : "var(--medium-blue)"};
  }

  &:disabled {
    border-color: ${({ $color }) =>
      $color === "lavender"
        ? "var(--medium-lavender)"
        : $color === "mint"
          ? "var(--medium-mint)"
          : "var(--medium-blue)"};

    color: ${({ $color }) =>
      $color === "lavender"
        ? "var(--medium-lavender)"
        : $color === "mint"
          ? "var(--medium-mint)"
          : "var(--medium-blue)"};
  }
`;
