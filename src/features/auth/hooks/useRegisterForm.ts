import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRegisterMutation } from '../api/authApi';
import { registerSchema, type RegisterFormValues } from '../schemas';

interface UseRegisterFormOptions {
  onSuccess: (message: string) => void;
}

export function useRegisterForm({ onSuccess }: UseRegisterFormOptions) {
  const [registerMutation, { isLoading }] = useRegisterMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onBlur',
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      await registerMutation({
        fullName: values.fullName,
        username: values.username,
        email: values.email,
        password: values.password,
      }).unwrap();

      onSuccess('Account created (demo). Please log in with the demo account below.');
    } catch {
      setServerError('Registration failed. Check your connection and try again.');
    }
  });

  return {
    control: form.control,
    errors: form.formState.errors,
    isSubmitting: isLoading,
    serverError,
    onSubmit,
  };
}
