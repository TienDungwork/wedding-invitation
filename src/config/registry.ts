import type { WeddingConfig } from "./schema";
import {
  demoCinematicWedding,
  demoEditorialWedding,
} from "./weddings/demo-editorial";

const WEDDING_REGISTRY: ReadonlyMap<string, WeddingConfig> = new Map([
  [demoEditorialWedding.slug, demoEditorialWedding],
  [demoCinematicWedding.slug, demoCinematicWedding],
]);

export const DEFAULT_WEDDING_SLUG = demoEditorialWedding.slug;

export function getDefaultWedding(): WeddingConfig {
  return demoEditorialWedding;
}

export function getWeddingBySlug(slug: string): WeddingConfig | null {
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]{2,64}$/.test(normalized)) {
    return null;
  }
  return WEDDING_REGISTRY.get(normalized) ?? null;
}

export function listWeddingSlugs(): string[] {
  return Array.from(WEDDING_REGISTRY.keys());
}
