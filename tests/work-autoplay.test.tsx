import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Work } from "@/components/sections/Work";
vi.mock("@/components/ui/InkBackground", () => ({ InkBackground: () => null }));
vi.mock("@/components/ui/ArchiveList", () => ({ ArchiveList: () => null }));
beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
  vi.stubGlobal("IntersectionObserver", class { constructor(private callback: Function) {} observe() { this.callback([{ isIntersecting: true }]); } disconnect() {} });
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });
const selected = () => screen.getAllByRole("tab").findIndex(t => t.getAttribute("aria-selected") === "true");
it("advances automatically and wraps back to the first project", () => {
  render(<Work />);
  for (const expected of [1, 2, 3, 0]) { act(() => vi.advanceTimersByTime(6000)); expect(selected()).toBe(expected); }
});
it("pauses on hover and supports an explicit pause control", () => {
  render(<Work />);
  const stage = screen.getByRole("tablist").closest(".work-stage")!;
  fireEvent.mouseEnter(stage); act(() => vi.advanceTimersByTime(12000)); expect(selected()).toBe(0);
  fireEvent.mouseLeave(stage); act(() => vi.advanceTimersByTime(6000)); expect(selected()).toBe(1);
  fireEvent.click(screen.getByRole("button", { name: /pause slideshow/i }));
  act(() => vi.advanceTimersByTime(12000)); expect(selected()).toBe(1);
});
it("keeps projects still when reduced motion is preferred", () => {
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
  render(<Work />); act(() => vi.advanceTimersByTime(12000)); expect(selected()).toBe(0);
});
