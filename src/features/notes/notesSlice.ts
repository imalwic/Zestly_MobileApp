import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { removeFavourite, toggleFavourite } from '../favourites/favouritesSlice';
import type { FavouriteNote } from './types';

export interface NotesState {
  byMealId: Record<string, FavouriteNote>;
}

const initialState: NotesState = {
  byMealId: {},
};

interface SetNotePayload {
  mealId: string;
  text: string;
  updatedAt?: number;
}

interface SetPhotoPayload {
  mealId: string;
  photoPath: string;
  updatedAt?: number;
}

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    setNote(state, action: PayloadAction<SetNotePayload>) {
      const { mealId, text, updatedAt = Date.now() } = action.payload;
      const existing = state.byMealId[mealId];
      state.byMealId[mealId] = {
        text: text.trim(),
        photoPath: existing?.photoPath,
        updatedAt,
      };
    },
    setPhoto(state, action: PayloadAction<SetPhotoPayload>) {
      const { mealId, photoPath, updatedAt = Date.now() } = action.payload;
      const existing = state.byMealId[mealId];
      state.byMealId[mealId] = {
        text: existing?.text ?? '',
        photoPath,
        updatedAt,
      };
    },
    removePhoto(state, action: PayloadAction<string>) {
      const mealId = action.payload;
      const existing = state.byMealId[mealId];
      if (!existing) return;
      if (existing.text.trim().length === 0) {
        delete state.byMealId[mealId];
      } else {
        state.byMealId[mealId] = {
          text: existing.text,
          updatedAt: Date.now(),
        };
      }
    },
    removeNote(state, action: PayloadAction<string>) {
      delete state.byMealId[action.payload];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(removeFavourite, (state, action) => {
      delete state.byMealId[action.payload];
    });
    builder.addCase(toggleFavourite, (state, action) => {
      // Removal via removeFavourite clears notes; toggleFavourite cleanup is handled when unfavouriting.
      void action;
    });
  },
});

export const { setNote, setPhoto, removePhoto, removeNote } = notesSlice.actions;
export const notesReducer = notesSlice.reducer;
