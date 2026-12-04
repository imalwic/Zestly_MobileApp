import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthStatus, AuthUser } from './types';

export interface AuthState {
  status: AuthStatus;
  user: AuthUser | null;
}

const initialState: AuthState = {
  status: 'checking',
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setChecking(state) {
      state.status = 'checking';
    },
    setSignedIn(state, action: PayloadAction<AuthUser>) {
      state.status = 'signedIn';
      state.user = action.payload;
    },
    setSignedOut(state) {
      state.status = 'signedOut';
      state.user = null;
    },
  },
});

export const { setChecking, setSignedIn, setSignedOut } = authSlice.actions;
export const authReducer = authSlice.reducer;
