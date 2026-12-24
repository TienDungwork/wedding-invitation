import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

interface EphemeralSecretsStore {
  sessionSecret?: string;
  piiPepper?: string;
  adminPassphraseHash?: string;
}

const globalStore = globalThis as typeof globalThis & {
  __weddingEphemeralSecrets?: EphemeralSecretsStore;
};

function getStore(): EphemeralSecretsStore {
  if (!globalStore.__weddingEphemeralSecrets) {
    globalStore.__weddingEphemeralSecrets = {};
  }
  return globalStore.__weddingEphemeralSecrets;
}

function readLocalSecretFile(filename: string): string | null {
  const safeBase = path.basename(filename);
  const rootDir = path.resolve(process.cwd());
  const fullPath = path.resolve(rootDir, safeBase);
  if (!fullPath.startsWith(rootDir + path.sep)) {
    return null;
  }
  if (fs.existsSync(fullPath)) {
    const content = fs.readFileSync(fullPath, "utf-8").trim();
    return content.length >= 12 ? content : null;
  }
  return null;
}

function isProductionRuntime(): boolean {
  return (
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_EPHEMERAL_SECRETS !== "1" &&
    !process.env.VITEST
  );
}

export function getSessionSecret(): string {
  const fromEnv = process.env.WEDDING_SESSION_SECRET?.trim();
  if (fromEnv && fromEnv.length >= 32) {
    return fromEnv;
  }

  const fromFile = readLocalSecretFile(".session-secret");
  if (fromFile && fromFile.length >= 32) {
    return fromFile;
  }

  if (isProductionRuntime()) {
    throw new Error(
      "Missing WEDDING_SESSION_SECRET (min 32 chars) in production runtime."
    );
  }

  const store = getStore();
  if (!store.sessionSecret) {
    console.warn(
      "[security] Generating ephemeral WEDDING_SESSION_SECRET for local instance; set WEDDING_SESSION_SECRET in production for horizontal scalability."
    );
    store.sessionSecret = crypto.randomBytes(32).toString("hex");
  }
  return store.sessionSecret;
}

export function getPiiPepper(): string {
  const fromEnv = process.env.WEDDING_PII_PEPPER?.trim();
  if (fromEnv && fromEnv.length >= 16) {
    return fromEnv;
  }

  if (isProductionRuntime()) {
    throw new Error(
      "Missing WEDDING_PII_PEPPER (min 16 chars) in production runtime."
    );
  }

  const store = getStore();
  if (!store.piiPepper) {
    console.warn(
      "[security] Generating ephemeral WEDDING_PII_PEPPER for local instance; set WEDDING_PII_PEPPER in production."
    );
    store.piiPepper = crypto.randomBytes(32).toString("hex");
  }
  return store.piiPepper;
}

/**
 * Resolves the SHA-256 digest of the configured host moderation passphrase.
 * Never hardcodes a literal passphrase; fails closed if none is configured.
 *
 * TODO(security): For multi-tenant SaaS (v2.0), migrate single host passphrase
 * to per-couple OAuth 2.0 / OIDC accounts with MFA and Argon2id password hashing.
 */
export function getExpectedAdminPassphraseDigest(): Buffer | null {
  const fromEnv = process.env.WEDDING_ADMIN_PASSPHRASE?.trim();
  if (fromEnv && fromEnv.length >= 12) {
    return crypto.createHash("sha256").update(fromEnv, "utf-8").digest();
  }

  const fromFile = readLocalSecretFile(".admin-secret");
  if (fromFile && fromFile.length >= 12) {
    return crypto.createHash("sha256").update(fromFile, "utf-8").digest();
  }

  return null;
}

export function isAdminAuthConfigured(): boolean {
  return getExpectedAdminPassphraseDigest() !== null;
}
