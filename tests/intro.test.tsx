import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { PortfolioIntro } from "@/components/layout/PortfolioIntro";
import { content } from "@/lib/content";
beforeEach(() => { vi.useFakeTimers(); vi.spyOn(window, "matchMedia").mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList); });
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });
it("spells the brand and reveals the portfolio automatically", () => {
  render(<PortfolioIntro />);
  expect(screen.getByRole("dialog")).toHaveAccessibleName(`Abdulhalim, ${content.identity.role} — loading portfolio`);
  expect(screen.getByText("Loading portfolio")).toBeInTheDocument();
  act(() => vi.advanceTimersByTime(6000));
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

it("reveals only one new letter per beat before opening the screen", () => {
  const { container } = render(<PortfolioIntro />);
  const letters = () => [...container.querySelectorAll(".intro-brand [data-visible=true]")].map(el => el.textContent).join("");
  expect(letters()).toBe("");
  act(() => vi.advanceTimersByTime(300)); expect(letters()).toBe("A");
  act(() => vi.advanceTimersByTime(240)); expect(letters()).toBe("AB");
  act(() => vi.advanceTimersByTime(240)); expect(letters()).toBe("ABD");
  const role = content.identity.role.toUpperCase();
  const roleEndsAt = 2860 + (role.length - 1) * 30;
  act(() => vi.advanceTimersByTime(roleEndsAt - 780)); expect(letters()).toBe("ABDULHALIM" + role);
  expect(screen.getByRole("dialog")).toHaveAttribute("data-leaving", "false");
  act(() => vi.advanceTimersByTime(500));
  expect(screen.getByRole("dialog")).toHaveAttribute("data-leaving", "true");
});
