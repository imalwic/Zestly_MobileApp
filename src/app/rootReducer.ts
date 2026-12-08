import { combineReducers } from '@reduxjs/toolkit';
import { authApi } from '../features/auth/api/authApi';
import { authReducer } from '../features/auth/authSlice';
import { favouritesReducer } from '../features/favourites/favouritesSlice';
import { notesReducer } from '../features/notes/notesSlice';
import { settingsReducer } from '../features/profile/settingsSlice';
import { mealApi } from '../features/recipes/api/mealApi';

export const rootReducer = combineReducers({
  [mealApi.reducerPath]: mealApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
  auth: authReducer,
  favourites: favouritesReducer,
  notes: notesReducer,
  settings: settingsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
