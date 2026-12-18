import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';

/**
 * Field-level encryption for secrets stored in the database (for example MFA secrets).
 * AES-256-GCM; the key comes from FIELD_ENCRYPTION_KEY, falling back to JWT_SECRET.
 */
function getKey(): Buffer {
  const source = process.env.FIELD_ENCRYPTION_KEY || process.env.JWT_SECRET || 'gma-dev-fallback-secret-32chars!!';
  return createHash('sha256').update(source).digest();
}

export function encryptField(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', getKey(), iv);
  const body = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  return ['v1', iv.toString('base64'), cipher.getAuthTag().toString('base64'), body.toString('base64')].join(':');
}

export function decryptField(stored: string): string | null {
  try {
    const [version, iv, tag, body] = stored.split(':');
    if (version !== 'v1') return null;
    const decipher = createDecipheriv('aes-256-gcm', getKey(), Buffer.from(iv, 'base64'));
    decipher.setAuthTag(Buffer.from(tag, 'base64'));
    return Buffer.concat([decipher.update(Buffer.from(body, 'base64')), decipher.final()]).toString('utf8');
  } catch {
    return null;
  }
}
