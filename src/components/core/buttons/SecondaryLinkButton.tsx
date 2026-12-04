import styled from "styled-components";
import Link from "next/link";
import { Color } from "@/types/Color";

type SecondaryLinkButtonProps = {
  inline?: boolean;
  color?: Color;
  href: string;
  newTab?: boolean;
  label: string;
};

export const SecondaryLinkButton = ({
  inline = false,
  color = "lavender",
  href,
  newTab = false,
  label,
}: SecondaryLinkButtonProps) => {
  return (
    <Button $inline={inline} $color={color} href={href} target={newTab ? "_blank" : undefined}>
      {label}
    </Button>
  );
};

const Button = styled(Link)<{ $inline: boolean; $color: Color }>`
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
`;
