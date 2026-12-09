import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '../../../app/hooks';
import {
  findRegisteredAccount,
  saveAuthToken,
  saveLocalSessionUser,
} from '../../../shared/services/keychain';
import { useLoginMutation } from '../api/authApi';
import { setSignedIn } from '../authSlice';
import { loginSchema, type LoginFormValues } from '../schemas';

function getLoginErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    const status = (error as { status: unknown }).status;
    if (status === 400 || status === 401) {
      return 'Incorrect username or password';
    }
    if (status === 'FETCH_ERROR') {
      return 'Network error. Check your internet connection and try again.';
    }
  }
  return 'Could not sign in. Please try again.';
}

export function useLoginForm() {
  const dispatch = useAppDispatch();
  const [loginMutation, { isLoading }] = useLoginMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
    mode: 'onBlur',
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      const response = await loginMutation({
        username: values.username,
        password: values.password,
      }).unwrap();

      await saveAuthToken(response.accessToken);
      dispatch(
        setSignedIn({
          id: response.id,
          username: response.username,
          firstName: response.firstName,
          lastName: response.lastName,
          email: response.email,
        }),
      );
    } catch (error) {
      const registeredUser = await findRegisteredAccount(
        values.username,
        values.password,
      );
      if (registeredUser) {
        await saveAuthToken(`local-session-${registeredUser.id}`);
        await saveLocalSessionUser(registeredUser);
        dispatch(setSignedIn(registeredUser));
        return;
      }
      setServerError(getLoginErrorMessage(error));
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
