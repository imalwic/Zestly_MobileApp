import { noteSchema } from '../noteSchema';

describe('noteSchema', () => {
  it('fails on empty or whitespace-only text', () => {
    expect(noteSchema.safeParse({ text: '' }).success).toBe(false);
    expect(noteSchema.safeParse({ text: '   ' }).success).toBe(false);
  });

  it('passes at exactly 200 characters and trims surrounding whitespace', () => {
    const exact200 = 'a'.repeat(200);
    const result = noteSchema.safeParse({ text: `  ${exact200}  ` });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.text).toBe(exact200);
      expect(result.data.text).toHaveLength(200);
    }
  });

  it('fails at 201 characters', () => {
    const tooLong = 'a'.repeat(201);
    expect(noteSchema.safeParse({ text: tooLong }).success).toBe(false);
  });
});
