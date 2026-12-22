import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ui-sdk/react/meter";

interface UiMeterProps {
  label: string;
  value: number;
  max: number;
  valueText?: string;
}

export function UiMeter({ label, value, max, valueText }: UiMeterProps) {
  return (
    <Meter className="ui-meter" value={value} min={0} max={max}>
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
