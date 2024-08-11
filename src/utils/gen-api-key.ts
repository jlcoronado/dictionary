import { createHmac, randomBytes } from 'node:crypto';

/**
 *
 * A utility to generate an API key
 *
 * @param input The input to encode
 * @returns `string` an API key
 *
 * @example
 * ```typescript
 * const key = genAPIKey({ owner: "self" });
 * ```
 */
export default function genAPIKey(input: Record<string, string>) {
  const secret = process.env.API_KEY_SECRET;
  if (!secret) throw new Error("API key secret isn't available");
  const encoded = Buffer.from(JSON.stringify(input), 'utf8').toString('base64');
  const hash = createHmac('sha256', secret).update(encoded).digest('base64');
  const prefix = randomBytes(8).toString('base64');
  return (
    prefix.replaceAll('=', '') +
    '.' +
    encoded.replaceAll('=', '') +
    '.' +
    hash.replaceAll('=', '')
  );
}
