import { describe, it, expect } from "vitest";
import { content } from "@/lib/content";

describe("content", () => {
  it("has identity fields", () => {
    expect(content.identity.name).toBe("Abdulhalim Oladimeji");
    expect(content.identity.role).toBe("AI-Powered Product Builder & Digital Solutions Specialist");
    expect(content.identity.intro.length).toBe(2);
    expect(content.identity.specialties.length).toBe(7);
    expect(content.identity.email).toMatch(/@/);
  });
  it("has the four selected projects", () => {
    expect(content.featuredProjects.map(p => p.id)).toEqual(["ogisback", "1971win-bd", "smart-finance", "elysian"]);
  });
  it("has at least 6 archive projects", () => {
    expect(content.archiveProjects.length).toBeGreaterThanOrEqual(6);
  });
  it("has at least 6 stack groups", () => {
    expect(content.stackGroups.length).toBeGreaterThanOrEqual(6);
  });
  it("every featured project has required fields", () => {
    for (const p of content.featuredProjects) {
      expect(p.title).toBeTruthy();
      expect(p.category).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(p.tech.length).toBeGreaterThan(0);
      // Images are optional; case studies may use the abstract preview.
      if ("image" in p) expect(p.image).toMatch(/^\//);
      if ("images" in p) {
        expect(p.images.length).toBeGreaterThan(0);
        p.images.forEach(image => expect(image).toMatch(/^\//));
      }
    }
  });
});
