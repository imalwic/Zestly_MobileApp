import { loginSchema, registerSchema } from '../schemas';

describe('auth schemas', () => {
  it('accepts valid login credentials', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: 'emilyspass',
    });
    expect(result.success).toBe(true);
  });

  it('rejects a short password on login', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: '123',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a registration password without a number', () => {
    const result = registerSchema.safeParse({
      fullName: 'Emily Johnson',
      username: 'emilys',
      email: 'emily@example.com',
      password: 'passwordOnly',
      confirmPassword: 'passwordOnly',
    });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid email address on registration', () => {
    const result = registerSchema.safeParse({
      fullName: 'Emily Johnson',
      username: 'emilys',
      email: 'emily@mail',
      password: 'password1',
      confirmPassword: 'password1',
    });
    expect(result.success).toBe(false);
  });

  it('rejects mismatched confirmPassword on registration', () => {
    const result = registerSchema.safeParse({
      fullName: 'Emily Johnson',
      username: 'emilys',
      email: 'emily@example.com',
      password: 'password1',
      confirmPassword: 'password2',
    });
    expect(result.success).toBe(false);
  });
});
