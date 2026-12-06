import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MealSummary } from '../recipes/types';

export interface FavouritesState {
  items: Record<string, MealSummary>;
}

const initialState: FavouritesState = {
  items: {},
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addFavourite(state, action: PayloadAction<MealSummary>) {
      state.items[action.payload.id] = action.payload;
    },
    removeFavourite(state, action: PayloadAction<string>) {
      delete state.items[action.payload];
    },
    toggleFavourite(state, action: PayloadAction<MealSummary>) {
      const meal = action.payload;
      if (state.items[meal.id]) {
        delete state.items[meal.id];
      } else {
        state.items[meal.id] = meal;
      }
    },
  },
});

export const { addFavourite, removeFavourite, toggleFavourite } = favouritesSlice.actions;
export const favouritesReducer = favouritesSlice.reducer;
