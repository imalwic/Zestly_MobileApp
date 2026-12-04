import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getAuthToken } from '../../../shared/services/keychain';
import type {
  AuthUser,
  DummyJsonLoginResponse,
  DummyJsonRegisterResponse,
  LoginRequest,
  RegisterRequest,
} from '../types';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
    prepareHeaders: async (headers) => {
      const token = await getAuthToken();
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation<DummyJsonLoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: {
          username: credentials.username,
          password: credentials.password,
          expiresInMins: 60,
        },
      }),
    }),
    getMe: builder.query<AuthUser, void>({
      query: () => '/auth/me',
      transformResponse: (res: AuthUser): AuthUser => ({
        id: res.id,
        username: res.username,
        firstName: res.firstName,
        lastName: res.lastName,
        email: res.email,
      }),
    }),
    register: builder.mutation<DummyJsonRegisterResponse, RegisterRequest>({
      query: (payload) => {
        const parts = payload.fullName.trim().split(/\s+/);
        const firstName = parts[0] ?? payload.fullName;
        const lastName = parts.slice(1).join(' ') || 'User';
        return {
          url: '/users/add',
          method: 'POST',
          body: {
            firstName,
            lastName,
            username: payload.username,
            email: payload.email,
            password: payload.password,
          },
        };
      },
    }),
  }),
});

export const { useLoginMutation, useGetMeQuery, useRegisterMutation } = authApi;
