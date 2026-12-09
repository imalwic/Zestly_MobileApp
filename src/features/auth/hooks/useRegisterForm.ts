import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { saveRegisteredAccount } from '../../../shared/services/keychain';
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
      const created = await registerMutation({
        fullName: values.fullName,
        username: values.username,
        email: values.email,
        password: values.password,
      }).unwrap();

      await saveRegisteredAccount({
        id: created.id ?? 1001,
        username: values.username,
        firstName: created.firstName,
        lastName: created.lastName,
        email: values.email,
        password: values.password,
      });

      onSuccess('Account created successfully. Please log in to continue.');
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
