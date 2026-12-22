import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";

export interface UiSegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface UiSegmentedControlProps<T extends string> {
  ariaLabel: string;
  value: T;
  options: readonly UiSegmentedOption<T>[];
  onValueChange: (value: T) => void;
  className?: string;
}

export function UiSegmentedControl<T extends string>({
  ariaLabel,
  value,
  options,
  onValueChange,
  className = "",
}: UiSegmentedControlProps<T>) {
  return (
    <SegmentedControl
      className={`ui-segmented ${className}`.trim()}
      aria-label={ariaLabel}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next as T);
      }}
    >
      <SegmentedControlIndicator className="ui-segmented-indicator" />
      {options.map((option) => (
        <SegmentedControlItem key={option.value} className="ui-segmented-item" value={option.value}>
          {option.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
