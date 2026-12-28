import { describe, expect, it } from "vitest";
import {
  DEFAULT_WEDDING_SLUG,
  getDefaultWedding,
  getWeddingBySlug,
  listWeddingSlugs,
} from "@/config/registry";
import { templateExampleWedding } from "@/config/weddings/TEMPLATE.example";

describe("Wedding Configuration & Multi-Slug Registry", () => {
  it("loads default Sage Green editorial demo wedding validly", () => {
    const wedding = getDefaultWedding();
    expect(wedding.slug).toBe(DEFAULT_WEDDING_SLUG);
    expect(wedding.theme.preset).toBe("sage-editorial");
    expect(wedding.music.title).toBe("Lễ Đường");
    expect(wedding.music.youtubeVideoId).toBe("XqgyD0yadH0");
    expect(wedding.music.src).toBe("/audio/wedding-aisle-processional.mp3");
    expect(wedding.envelope.openCta).toBe("Mở Thiệp Mời");
    expect(wedding.gallery.photos.length).toBeGreaterThanOrEqual(8);
    expect(wedding.story.milestones.length).toBe(3);
    expect(wedding.story.milestones.map((m) => m.id)).toEqual([
      "first-meeting",
      "officially-together",
      "the-wedding",
    ]);
    expect(wedding.story.milestones.map((m) => m.chapterNumber)).toEqual([
      "01",
      "02",
      "03",
    ]);
    expect(wedding.events.filter((e) => e.enabled).length).toBeGreaterThanOrEqual(1);
    expect(wedding.locations?.map((l) => l.venueName)).toEqual([
      "Tư Gia Nhà Trai",
      "Tư Gia Nhà Gái",
    ]);
  });

  it("supports multiple wedding slugs without altering UI", () => {
    const slugs = listWeddingSlugs();
    expect(slugs).toContain("demo-editorial");
    expect(slugs).toContain("cinematic-film");

    const cinematic = getWeddingBySlug("cinematic-film");
    expect(cinematic?.theme.preset).toBe("cinematic-memory");
  });

  it("rejects malformed or path-traversal slugs safely", () => {
    expect(getWeddingBySlug("../etc/passwd")).toBeNull();
    expect(getWeddingBySlug("<script>")).toBeNull();
    expect(getWeddingBySlug("nonexistent-couple")).toBeNull();
  });

  it("validates the couple onboarding starter template", () => {
    expect(templateExampleWedding.slug).toBe("mau-thiep-moi");
    expect(templateExampleWedding.features.rsvpEnabled).toBe(true);
  });
});
