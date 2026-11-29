import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/sections/Contact";
import { Work } from "@/components/sections/Work";
import { content } from "@/lib/content";
vi.mock("@/components/ui/InkBackground", () => ({ InkBackground: () => null }));
vi.mock("@/components/ui/ArchiveList", () => ({ ArchiveList: () => null }));
describe("reference-inspired sections", () => {
  it("switches the displayed project with click and arrow keys", () => {
    render(<Work />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(content.featuredProjects.length);
    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent(content.featuredProjects[1].title);
    fireEvent.keyDown(tabs[1], { key: "ArrowRight" });
    expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    expect(tabs[2]).toHaveFocus();
  });
  it("copies the real email address and confirms success", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<Contact />);
    fireEvent.click(screen.getByRole("button", { name: /copy email/i }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(content.identity.email));
    expect(await screen.findByText("Copied")).toBeInTheDocument();
  });
  it("keeps a usable email link when clipboard access fails", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: vi.fn().mockRejectedValue(new Error("Denied")) } });
    render(<Contact />);
    fireEvent.click(screen.getByRole("button", { name: /copy email/i }));
    expect(await screen.findByRole("status")).toHaveTextContent(/select the email/i);
    expect(screen.getByRole("link", { name: content.identity.email })).toHaveAttribute("href", "mailto:" + content.identity.email);
  });
});
