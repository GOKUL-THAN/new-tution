import { z } from 'zod';
import { TESTIMONIAL_CATEGORIES } from '@/data/testimonials';

const managedImagePath = /^\/uploads\/testimonials\/[0-9a-f-]{36}\.(png|jpe?g|webp)$/i;

const optionalText = (max: number) =>
  z.string().trim().max(max).nullable().optional();

export const testimonialFieldsSchema = z.object({
  studentName: z.string().trim().min(2).max(120),
  studentImageUrl: z.string().regex(managedImagePath).nullable().optional(),
  curriculum: z.enum(['CBSE', 'ICSE', 'IB', 'IGCSE', 'Other']),
  className: optionalText(40),
  location: optionalText(120),
  content: z.string().trim().min(20).max(1200),
  rating: z.number().int().min(1).max(5),
  achievement: optionalText(160),
  aspiration: optionalText(120),
  categories: z.array(z.enum(TESTIMONIAL_CATEGORIES)).max(TESTIMONIAL_CATEGORIES.length).default([]),
  hasConsent: z.boolean(),
});

export const testimonialCreateSchema = testimonialFieldsSchema;

export const testimonialUpdateSchema = testimonialFieldsSchema.partial().extend({
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).optional(),
  isVerified: z.boolean().optional(),
  isPublished: z.boolean().optional(),
});

export const testimonialAdminRecordSchema = z.object({
  id: z.string(),
  studentName: z.string(),
  studentImageUrl: z.string().nullable(),
  curriculum: z.string(),
  className: z.string().nullable(),
  location: z.string().nullable(),
  content: z.string(),
  rating: z.number(),
  achievement: z.string().nullable(),
  aspiration: z.string().nullable(),
  categories: z.array(z.string()),
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']),
  isVerified: z.boolean(),
  hasConsent: z.boolean(),
  isPublished: z.boolean(),
  createdAt: z.string(),
});

export type TestimonialAdminRecord = z.infer<typeof testimonialAdminRecordSchema>;

export const TESTIMONIAL_ADMIN_ROLES = [
  'SUPER_ADMIN',
  'ACADEMIC_ADMIN',
  'CONTENT_EDITOR',
] as const;

export function isManagedTestimonialImage(value: string | null | undefined): value is string {
  return typeof value === 'string' && managedImagePath.test(value);
}
