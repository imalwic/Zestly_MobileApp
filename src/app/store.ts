import { configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import { authApi } from '../features/auth/api/authApi';
import { photoCleanupListener } from '../features/notes/photo.service';
import { mealApi } from '../features/recipes/api/mealApi';
import { reduxStorage } from '../shared/services/storage';
import { rootReducer } from './rootReducer';

export const persistConfig = {
  key: 'zestly',
  version: 1,
  storage: reduxStorage,
  whitelist: ['favourites', 'notes', 'settings'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(mealApi.middleware, authApi.middleware, photoCleanupListener.middleware),
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
