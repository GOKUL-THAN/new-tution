import { z } from 'zod';

export const registerSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(100),
  lastName: z.string().trim().min(1, 'Last name is required').max(100),
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[a-z]/, 'Must contain a lowercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
  phone: z.string().trim().max(20).optional().or(z.literal('')),
  role: z.enum(['STUDENT', 'PARENT']).default('STUDENT'),
  stream: z.string().trim().max(100).optional(),
  school: z.string().trim().max(200).optional(),
  boardId: z.string().optional(),
  classId: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
  mfaCode: z.string().trim().max(20).optional(),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Valid email is required').toLowerCase(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[a-z]/, 'Must contain a lowercase letter')
    .regex(/[0-9]/, 'Must contain a number'),
});

export const enquirySchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(200),
  email: z
    .string()
    .trim()
    .email('Valid email is required')
    .optional()
    .or(z.literal('')),
  // Spaces, dashes and brackets are accepted and removed, so a typed number is never rejected for its format.
  phone: z
    .string()
    .transform((value) => value.replace(/[\s().-]/g, ''))
    .pipe(z.string().min(10, 'Valid phone number is required').max(15)),
  interest: z.string().trim().max(200).optional(),
  studentClass: z.string().trim().max(50).optional(),
  board: z.string().trim().max(100).optional(),
  learningFormat: z.string().trim().max(100).optional(),
  source: z.string().trim().max(100).optional(),
  message: z.string().max(2000).optional(),
  consentGiven: z
    .boolean()
    .refine((val) => val === true, 'Consent is required'),
});

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(200),
  email: z.string().trim().email('Valid email is required'),
  subject: z.string().trim().min(1, 'Subject is required').max(200),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(5000),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type EnquiryInput = z.infer<typeof enquirySchema>;
export type ContactInput = z.infer<typeof contactSchema>;
