import { useEffect, useState } from "react";
import { UiButton } from "@/components/ui/UiButton";
import { UiMeter } from "@/components/ui/UiMeter";
import { UiSegmentedControl } from "@/components/ui/UiSegmentedControl";
import type { Locale } from "@/i18n/ui";
import { UI } from "@/i18n/ui";
import "./RateLimiterDemo.css";

type PresetKey = "api" | "strict";

const PRESETS: Record<PresetKey, { capacity: number; refillPerSec: number }> = {
  api: { capacity: 10, refillPerSec: 2 },
  strict: { capacity: 5, refillPerSec: 1 },
};

const TRACE_SLOTS = 18;
const MAX_EVENTS = 6;

interface RequestEvent {
  id: number;
  status: 200 | 429;
  remaining: number;
  at: string;
}

interface RateLimiterDemoProps {
  locale?: Locale;
  variant?: "home" | "article";
}

export function RateLimiterDemo({ locale = "en", variant = "article" }: RateLimiterDemoProps) {
  const t = UI[locale].sim;
  const intlLocale = locale === "pt" ? "pt-BR" : "en-US";

  const [preset, setPreset] = useState<PresetKey>("api");
  const config = PRESETS[preset];

  const [tokens, setTokens] = useState<number>(config.capacity);
  const [accepted, setAccepted] = useState(0);
  const [rejected, setRejected] = useState(0);
  const [trace, setTrace] = useState<(200 | 429)[]>([]);
  const [events, setEvents] = useState<RequestEvent[]>([]);
  const [emptyFlash, setEmptyFlash] = useState(false);

  useEffect(() => {
    setTokens(config.capacity);
  }, [preset, config.capacity]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTokens((prev) => Math.min(config.capacity, prev + config.refillPerSec));
    }, 1000);
    return () => clearInterval(interval);
  }, [config.capacity, config.refillPerSec]);

  useEffect(() => {
    if (!emptyFlash) return;
    const timeout = setTimeout(() => setEmptyFlash(false), 320);
    return () => clearTimeout(timeout);
  }, [emptyFlash]);

  function sendRequests(count: number) {
    let available = tokens;
    let ok = 0;
    let limited = 0;
    let hitEmpty = false;
    const batchTrace: (200 | 429)[] = [];
    const batchEvents: RequestEvent[] = [];
    const now = new Date().toLocaleTimeString(intlLocale, {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    for (let i = 0; i < count; i++) {
      if (available >= 1) {
        available -= 1;
        ok += 1;
        batchTrace.push(200);
        batchEvents.push({
          id: Date.now() + i + Math.random(),
          status: 200,
          remaining: available,
          at: now,
        });
      } else {
        limited += 1;
        hitEmpty = true;
        batchTrace.push(429);
        batchEvents.push({
          id: Date.now() + i + Math.random(),
          status: 429,
          remaining: available,
          at: now,
        });
      }
    }

    setTokens(available);
    if (ok > 0) setAccepted((prev) => prev + ok);
    if (limited > 0) setRejected((prev) => prev + limited);
    setTrace((prev) => [...prev, ...batchTrace].slice(-TRACE_SLOTS));
    setEvents((prev) => [...batchEvents.reverse(), ...prev].slice(0, MAX_EVENTS));
    if (hitEmpty) setEmptyFlash(true);
  }

  function reset() {
    setTokens(config.capacity);
    setAccepted(0);
    setRejected(0);
    setTrace([]);
    setEvents([]);
    setEmptyFlash(false);
  }

  const presetOptions = [
    { value: "api" as const, label: t.standardLabel },
    { value: "strict" as const, label: t.strictLabel },
  ];

  const paddedTrace: (200 | 429 | null)[] = [
    ...Array.from<null>({ length: Math.max(0, TRACE_SLOTS - trace.length) }).fill(null),
    ...trace.slice(-TRACE_SLOTS),
  ];

  return (
    <section
      className={`instrument-panel rl-demo ${variant === "home" ? "rl-demo-home" : "rl-demo-article"}`}
      aria-label={t.ariaLabel}
    >
      {variant === "article" && (
        <div className="rl-header">
          <div>
            <h2 className="rl-title">{t.title}</h2>
            <p className="rl-subtitle">{t.refillSummary(config.refillPerSec, config.capacity)}</p>
          </div>
          <UiSegmentedControl
            ariaLabel={t.presetLabel}
            value={preset}
            options={presetOptions}
            onValueChange={setPreset}
          />
        </div>
      )}

      <div className="rl-grid">
        <div className="rl-primary">
          {variant === "home" && (
            <div className="rl-home-top">
              <div className="rl-live-status">
                <span className="rl-status-dot" aria-hidden="true" />
                <span>{t.liveTag}</span>
              </div>
              <UiSegmentedControl
                ariaLabel={t.presetLabel}
                value={preset}
                options={presetOptions}
                onValueChange={setPreset}
              />
            </div>
          )}

          <div className="rl-capacity">
            <UiMeter
              label={t.availableLabel}
              value={tokens}
              max={config.capacity}
              locale={intlLocale}
              valueText={`${tokens} / ${config.capacity}`}
              getValueLabel={(val, max, percent) => t.meterValueLabel(val, max, percent)}
            />
            <div
              className="rl-cells"
              style={{ gridTemplateColumns: `repeat(${config.capacity}, minmax(0, 1fr))` }}
              aria-hidden="true"
            >
              {Array.from({ length: config.capacity }, (_, idx) => (
                <div
                  key={`${preset}-${idx}`}
                  className="rl-cell"
                  data-filled={String(idx < tokens)}
                  data-empty-flash={emptyFlash && tokens === 0 ? "true" : undefined}
                />
              ))}
            </div>
          </div>

          <div className="rl-controls">
            <UiButton className="btn btn-signal" onClick={() => sendRequests(1)}>
              {t.sendOne}
            </UiButton>
            <UiButton className="btn btn-ghost" onClick={() => sendRequests(5)}>
              {t.sendBurst}
            </UiButton>
            <UiButton className="btn btn-ghost" onClick={reset}>
              {t.reset}
            </UiButton>
          </div>

          {variant === "article" && (
            <div className="rl-stats" aria-live="polite">
              <div className="rl-stat">
                <span className="rl-stat-label">{t.acceptedLabel}</span>
                <strong className="rl-stat-val rl-ok">{accepted}</strong>
              </div>
              <div className="rl-stat">
                <span className="rl-stat-label">{t.limitedLabel}</span>
                <strong className="rl-stat-val rl-err">{rejected}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="rl-secondary">
          {variant === "home" ? (
            <>
              <div className="rl-stats" aria-live="polite">
                <div className="rl-stat">
                  <span className="rl-stat-label">{t.acceptedLabel}</span>
                  <strong className="rl-stat-val rl-ok">{accepted}</strong>
                </div>
                <div className="rl-stat">
                  <span className="rl-stat-label">{t.limitedLabel}</span>
                  <strong className="rl-stat-val rl-err">{rejected}</strong>
                </div>
              </div>

              <div className="rl-trace-block">
                <div className="rl-trace-head">
                  <span>{t.traceLabel}</span>
                  <span className="rl-trace-slots">{t.traceSlots}</span>
                </div>
                <div className="rl-trace" aria-hidden="true">
                  {paddedTrace.map((status, idx) => (
                    <div
                      key={`slot-${idx}`}
                      className="rl-trace-bar"
                      data-status={status === null ? "idle" : String(status)}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="rl-log-block">
              <div className="rl-log-head">
                <span>{t.logLabel}</span>
                <span>{t.logHint}</span>
              </div>
              <ul className="rl-log" aria-live="polite">
                {events.length === 0 ? (
                  <li className="rl-log-empty">{t.logEmpty}</li>
                ) : (
                  events.map((ev) => (
                    <li key={ev.id} className="rl-log-row">
                      <span className={ev.status === 200 ? "rl-badge-ok" : "rl-badge-err"}>
                        HTTP {ev.status}
                      </span>
                      <span className="rl-log-rem">
                        {t.remainingPrefix}: {ev.remaining}
                      </span>
                      <span className="rl-log-time">{ev.at}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
