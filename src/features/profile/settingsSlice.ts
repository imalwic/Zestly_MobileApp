import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ThemeMode } from '../../shared/theme/tokens';

export interface ProfileOverride {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  avatarPath?: string;
}

export interface SettingsState {
  themeMode: ThemeMode;
  profileOverride: ProfileOverride | null;
}

const initialState: SettingsState = {
  themeMode: 'light',
  profileOverride: null,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
    },
    toggleThemeMode(state) {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
    },
    setProfileOverride(state, action: PayloadAction<ProfileOverride>) {
      state.profileOverride = action.payload;
    },
    clearProfileOverride(state) {
      state.profileOverride = null;
    },
  },
});

export const {
  setThemeMode,
  toggleThemeMode,
  setProfileOverride,
  clearProfileOverride,
} = settingsSlice.actions;
export const settingsReducer = settingsSlice.reducer;
