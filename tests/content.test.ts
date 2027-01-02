import { describe, expect, it } from "vitest";
import { experience } from "../content/experience";
import { profile } from "../content/profile";
import { projects } from "../content/projects";

describe("content files", () => {
  it("keeps the email unpublished and the bio filled in", () => {
    expect(profile.links.email).toBeNull();
    expect(profile.name.length).toBeGreaterThan(0);
    expect(profile.bio.length).toBeGreaterThan(0);
  });

  it("gives every project a unique slug, a title and a summary", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of projects) {
      expect(p.title).not.toBe("");
      expect(p.summary).not.toBe("");
    }
  });

  it("gives every experience entry a title, an org and an end", () => {
    expect(experience.length).toBeGreaterThan(0);
    for (const e of experience) {
      expect(e.title).not.toBe("");
      expect(e.org).not.toBe("");
      expect(e.end).not.toBe("");
    }
  });
});
