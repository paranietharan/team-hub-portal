export function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.trim() === '') {
    throw new Error(
      'CRITICAL: JWT_SECRET environment variable is missing or empty. Please define JWT_SECRET in your environment or .env file.'
    );
  }
  return new TextEncoder().encode(secret);
}

export function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url || url.trim() === '') {
    throw new Error(
      'CRITICAL: DATABASE_URL environment variable is missing or empty. Please define DATABASE_URL in your environment or .env file.'
    );
  }
  return url;
}
