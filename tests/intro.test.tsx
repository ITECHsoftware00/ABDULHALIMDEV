import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { PortfolioIntro } from "@/components/layout/PortfolioIntro";
beforeEach(() => { vi.useFakeTimers(); vi.spyOn(window, "matchMedia").mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList); });
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });
it("spells the brand and reveals the portfolio automatically", () => {
  render(<PortfolioIntro />);
  expect(screen.getByRole("dialog")).toHaveAccessibleName("Abdulhalim Dev — loading portfolio");
  expect(screen.getByText("Loading portfolio")).toBeInTheDocument();
  act(() => vi.advanceTimersByTime(3200));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
it("lets visitors skip immediately", () => {
  render(<PortfolioIntro />); fireEvent.click(screen.getByRole("button", { name: /skip intro/i }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
it("bypasses the intro for reduced motion", () => {
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
  render(<PortfolioIntro />); expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
