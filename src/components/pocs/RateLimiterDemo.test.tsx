import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { RateLimiterDemo } from "@/components/pocs/RateLimiterDemo";

describe("RateLimiterDemo", () => {
  it("renders accessible controls, meter, and initial capacity in English", () => {
    render(<RateLimiterDemo locale="en" variant="article" />);

    expect(
      screen.getByRole("region", { name: "Token Bucket Rate Limiter Simulator" }),
    ).toBeTruthy();
    const meter = screen.getByRole("meter", { name: "Available capacity" });
    expect(meter.getAttribute("aria-valuenow")).toBe("10");
    expect(meter.getAttribute("aria-valuemax")).toBe("10");

    const presetGroup = screen.getByRole("radiogroup", { name: "Rate limiter preset" });
    expect(
      within(presetGroup)
        .getByRole("radio", { name: "Standard (10 / 2s)" })
        .getAttribute("aria-checked"),
    ).toBe("true");
    expect(screen.getByRole("button", { name: "Send 1 request" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Send burst (5)" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reset" })).toBeTruthy();
  });

  it("drains capacity, tracks HTTP 200 and 429 responses, and resets cleanly", async () => {
    const user = userEvent.setup();
    render(<RateLimiterDemo locale="en" variant="article" />);

    await user.click(screen.getByRole("button", { name: "Send burst (5)" }));
    await user.click(screen.getByRole("button", { name: "Send burst (5)" }));
    await user.click(screen.getByRole("button", { name: "Send 1 request" }));

    const meter = screen.getByRole("meter", { name: "Available capacity" });
    expect(meter.getAttribute("aria-valuenow")).toBe("0");

    const log = screen.getByRole("list");
    expect(within(log).getAllByText("HTTP 429")).toHaveLength(1);
    expect(within(log).getAllByText("HTTP 200")).toHaveLength(5);

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(meter.getAttribute("aria-valuenow")).toBe("10");
    expect(within(log).getByText("Send a request or burst to inspect responses.")).toBeTruthy();
  });

  it("switches presets via keyboard and updates capacity to strict mode", async () => {
    const user = userEvent.setup();
    render(<RateLimiterDemo locale="en" variant="home" />);

    const standard = screen.getByRole("radio", { name: "Standard (10 / 2s)" });
    standard.focus();
    await user.keyboard("{ArrowRight}");

    const strict = screen.getByRole("radio", { name: "Strict (5 / 1s)" });
    expect(strict.getAttribute("aria-checked")).toBe("true");

    const meter = screen.getByRole("meter", { name: "Available capacity" });
    expect(meter.getAttribute("aria-valuemax")).toBe("5");
    expect(meter.getAttribute("aria-valuenow")).toBe("5");
  });

  it("localizes all visible control names in Portuguese", () => {
    render(<RateLimiterDemo locale="pt" variant="home" />);

    expect(
      screen.getByRole("region", { name: "Simulador de Rate Limiter Token Bucket" }),
    ).toBeTruthy();
    expect(screen.getByRole("meter", { name: "Capacidade disponível" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Enviar 1 requisição" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Enviar rajada (5)" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Resetar" })).toBeTruthy();
    expect(screen.getByText("Simulação ao vivo no cliente")).toBeTruthy();
  });
});
