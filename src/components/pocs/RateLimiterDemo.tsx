import { useEffect, useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";
import { UiButton } from "@/components/ui/UiButton";
import { UiMeter } from "@/components/ui/UiMeter";
import "./RateLimiterDemo.css";

type PresetKey = "api" | "strict";

const PRESETS: Record<PresetKey, { capacity: number; refillPerSec: number; label: string }> = {
  api: { capacity: 10, refillPerSec: 2, label: "Standard (10 cap, 2/s)" },
  strict: { capacity: 5, refillPerSec: 1, label: "Strict (5 cap, 1/s)" },
};

interface RequestEvent {
  id: number;
  status: 200 | 429;
  remaining: number;
  at: string;
}

export function RateLimiterDemo() {
  const [preset, setPreset] = useState<PresetKey>("api");
  const config = PRESETS[preset];

  const [tokens, setTokens] = useState<number>(config.capacity);
  const [accepted, setAccepted] = useState(0);
  const [rejected, setRejected] = useState(0);
  const [events, setEvents] = useState<RequestEvent[]>([]);

  useEffect(() => {
    setTokens(config.capacity);
  }, [preset, config.capacity]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTokens((prev) => Math.min(config.capacity, prev + config.refillPerSec));
    }, 1000);
    return () => clearInterval(interval);
  }, [config.capacity, config.refillPerSec]);

  function sendRequests(count: number) {
    setTokens((currentTokens) => {
      let available = currentTokens;
      let ok = 0;
      let limited = 0;
      const batchEvents: RequestEvent[] = [];
      const now = new Date().toLocaleTimeString([], {
        hour12: false,
        minute: "2-digit",
        second: "2-digit",
      });

      for (let i = 0; i < count; i++) {
        if (available >= 1) {
          available -= 1;
          ok += 1;
          batchEvents.push({
            id: Date.now() + i + Math.random(),
            status: 200,
            remaining: available,
            at: now,
          });
        } else {
          limited += 1;
          batchEvents.push({
            id: Date.now() + i + Math.random(),
            status: 429,
            remaining: available,
            at: now,
          });
        }
      }

      if (ok > 0) setAccepted((prev) => prev + ok);
      if (limited > 0) setRejected((prev) => prev + limited);
      setEvents((prev) => [...batchEvents.reverse(), ...prev].slice(0, 6));

      return available;
    });
  }

  function reset() {
    setTokens(config.capacity);
    setAccepted(0);
    setRejected(0);
    setEvents([]);
  }

  return (
    <section className="rl-demo" aria-label="Token Bucket Rate Limiter Simulator">
      <div className="rl-header">
        <div>
          <h3 className="rl-title">Token Bucket Simulator</h3>
          <p className="rl-subtitle">
            Refills {config.refillPerSec} token{config.refillPerSec > 1 ? "s" : ""}/sec up to{" "}
            {config.capacity} max.
          </p>
        </div>

        <SegmentedControl
          className="rl-segmented"
          value={preset}
          onValueChange={(val) => {
            if (val === "api" || val === "strict") setPreset(val);
          }}
          aria-label="Rate limiter preset"
        >
          <SegmentedControlItem className="rl-seg-item" value="api">
            Standard
          </SegmentedControlItem>
          <SegmentedControlItem className="rl-seg-item" value="strict">
            Strict
          </SegmentedControlItem>
        </SegmentedControl>
      </div>

      <UiMeter
        label="Available tokens"
        value={tokens}
        max={config.capacity}
        valueText={`${tokens} / ${config.capacity}`}
      />

      <div className="rl-controls">
        <UiButton className="btn btn-primary" onClick={() => sendRequests(1)}>
          Send 1 request
        </UiButton>
        <UiButton className="btn btn-secondary" onClick={() => sendRequests(5)}>
          Send burst (5)
        </UiButton>
        <UiButton className="btn btn-secondary" onClick={reset}>
          Reset
        </UiButton>
      </div>

      <div className="rl-stats" aria-live="polite">
        <div className="rl-stat">
          <span className="rl-stat-label">Accepted (200)</span>
          <strong className="rl-stat-val rl-ok">{accepted}</strong>
        </div>
        <div className="rl-stat">
          <span className="rl-stat-label">Rate limited (429)</span>
          <strong className="rl-stat-val rl-err">{rejected}</strong>
        </div>
      </div>

      {events.length > 0 && (
        <ul className="rl-log">
          {events.map((ev) => (
            <li key={ev.id} className="rl-log-row">
              <span className={ev.status === 200 ? "rl-badge-ok" : "rl-badge-err"}>
                HTTP {ev.status}
              </span>
              <span>tokens left: {ev.remaining}</span>
              <span className="muted">{ev.at}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
