import { z } from 'zod';

export const NOTE_MAX_LENGTH = 200;

export const noteSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, 'Note must be 1-200 characters')
    .max(NOTE_MAX_LENGTH, 'Note must be 1-200 characters'),
});

export type NoteFormValues = z.infer<typeof noteSchema>;
