import { randomUUID } from 'crypto';
import { mkdir, unlink, writeFile } from 'fs/promises';
import path from 'path';
import prisma from '@/lib/db';
import { isManagedTestimonialImage } from '@/lib/testimonials';

const uploadDirectory = path.join(process.cwd(), 'public', 'uploads', 'testimonials');

export async function saveTestimonialImage(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length === 0 || buffer.length > 2 * 1024 * 1024) {
    throw new TypeError('Image must be between 1 byte and 2 MB.');
  }

  const info = getImageInfo(buffer, file.type);
  if (!info) {
    throw new TypeError('Upload a valid PNG, JPEG, or WebP image.');
  }

  const filename = `${randomUUID()}.${info.extension}`;

  // Prefer database-backed asset storage on serverless/read-only runtimes (e.g. Vercel)
  if (process.env.VERCEL === '1') {
    const asset = await prisma.uploadedAsset.create({
      data: {
        filename,
        mimeType: info.mimeType,
        sizeBytes: buffer.length,
        dataBase64: buffer.toString('base64'),
      },
      select: { id: true },
    });
    return `/api/assets/${asset.id}`;
  }

  try {
    await mkdir(uploadDirectory, { recursive: true });
    await writeFile(path.join(uploadDirectory, filename), buffer, { flag: 'wx' });
    return `/uploads/testimonials/${filename}`;
  } catch {
    const asset = await prisma.uploadedAsset.create({
      data: {
        filename,
        mimeType: info.mimeType,
        sizeBytes: buffer.length,
        dataBase64: buffer.toString('base64'),
      },
      select: { id: true },
    });
    return `/api/assets/${asset.id}`;
  }
}

export async function removeTestimonialImage(url: string): Promise<void> {
  if (url.startsWith('/api/assets/')) {
    const id = url.replace('/api/assets/', '').trim();
    if (id) {
      await prisma.uploadedAsset.deleteMany({ where: { id } }).catch(() => {});
    }
    return;
  }

  if (!isManagedTestimonialImage(url)) return;

  const filename = path.basename(url);
  const filePath = path.join(uploadDirectory, filename);
  try {
    await unlink(filePath);
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return;
    throw error;
  }
}

function getImageInfo(
  buffer: Buffer,
  mimeType: string
): { extension: string; mimeType: string } | null {
  if (
    mimeType === 'image/png' &&
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  ) {
    return { extension: 'png', mimeType: 'image/png' };
  }

  if (
    mimeType === 'image/jpeg' &&
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return { extension: 'jpg', mimeType: 'image/jpeg' };
  }

  if (
    mimeType === 'image/webp' &&
    buffer.length >= 12 &&
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return { extension: 'webp', mimeType: 'image/webp' };
  }

  return null;
}
