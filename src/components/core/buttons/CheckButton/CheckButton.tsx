import styled from "styled-components";
import { CheckboxProps } from "../Checkbox/Checkbox";

export function CheckButton({ height, width, label, labelFontSize, onChange, checked }: CheckboxProps) {
  return (
    <StyledCheckButton
      type="button"
      aria-pressed={checked}
      onClick={() => onChange(!checked)}
      $checked={checked}
      $height={height}
      $width={width}
      $hasLabel={!!label}
    >
      {label && (
        <Label $fontSize={labelFontSize} $checked={checked}>
          {label}
        </Label>
      )}
    </StyledCheckButton>
  );
}

export default CheckButton;

const StyledCheckButton = styled.button<{
  $checked: boolean;
  $height?: string;
  $width?: string;
  $hasLabel: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  height: ${({ $height }) => $height || "auto"};
  min-height: ${({ $height }) => ($height ? "0" : "var(--button-height)")};
  width: ${({ $width }) => $width || "var(--button-width)"};
  gap: ${({ $hasLabel }) => ($hasLabel ? "var(--spacing-12)" : "0px")};
  padding: var(--check-button-padding);
  border: var(--check-button-border);
  border-radius: var(--button-border-radius);
  background-color: ${({ $checked }) => ($checked ? "var(--color-violet-500)" : "var(--color-white)")};
  white-space: pre-wrap;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;

  &:hover {
    background-color: ${({ $checked }) => ($checked ? "var(--color-violet-400)" : "var(--color-orchid-light)")};
  }
`;

const Label = styled.span<{ $fontSize?: string; $checked: boolean }>`
  font-weight: var(--check-button-label-font-weight);
  font-size: ${({ $fontSize }) => $fontSize || "var(--check-button-label-font-size)"};
  line-height: var(--button-text-line-height);
  letter-spacing: var(--button-text-letter-spacing);
  text-align: var(--button-text-text-align);
  color: ${({ $checked }) => ($checked ? "var(--color-white)" : "var(--color-midnight)")};
`;
