import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ui-sdk/react/meter";

interface UiMeterProps {
  label: string;
  value: number;
  max: number;
  valueText?: string;
  getValueLabel?: (value: number, max: number, percent: number) => string;
  locale?: string;
}

export function UiMeter({ label, value, max, valueText, getValueLabel, locale }: UiMeterProps) {
  return (
    <Meter
      className="ui-meter"
      value={value}
      min={0}
      max={max}
      locale={locale}
      getValueLabel={
        getValueLabel
          ? (current, details) => getValueLabel(current, details.max, Math.round(details.percent))
          : undefined
      }
    >
      <div className="ui-meter-head">
        <MeterLabel className="ui-meter-label">{label}</MeterLabel>
        <MeterValue className="ui-meter-value">{() => valueText ?? `${value} / ${max}`}</MeterValue>
      </div>
      <MeterTrack className="ui-meter-track">
        <MeterIndicator className="ui-meter-indicator" />
      </MeterTrack>
    </Meter>
  );
}
