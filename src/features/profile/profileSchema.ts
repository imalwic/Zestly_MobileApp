import { z } from 'zod';

export const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'First name is required')
    .max(30, 'First name must be 30 characters or less'),
  lastName: z
    .string()
    .trim()
    .min(1, 'Last name is required')
    .max(30, 'Last name must be 30 characters or less'),
  email: z.string().trim().email('Enter a valid email address'),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
