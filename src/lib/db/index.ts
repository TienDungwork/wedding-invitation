import type { WeddingRepository } from "./repository";
import { SqliteWeddingRepository } from "./sqlite";

const globalRepo = globalThis as typeof globalThis & {
  __weddingRepository?: WeddingRepository;
};

export function getWeddingRepository(): WeddingRepository {
  if (!globalRepo.__weddingRepository) {
    globalRepo.__weddingRepository = new SqliteWeddingRepository(
      process.env.WEDDING_DB_PATH
    );
  }
  return globalRepo.__weddingRepository;
}

/**
 * Used strictly in automated tests to swap in an isolated in-memory SQLite instance.
 */
export function setWeddingRepositoryForTesting(repo: WeddingRepository | null): void {
  globalRepo.__weddingRepository = repo ?? undefined;
}
