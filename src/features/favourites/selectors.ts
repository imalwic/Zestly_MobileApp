import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/rootReducer';

export const selectFavouriteItems = (state: RootState) => state.favourites.items;

export const selectFavouritesList = createSelector([selectFavouriteItems], (items) =>
  Object.values(items),
);

export const selectFavouritesCount = createSelector(
  [selectFavouritesList],
  (list) => list.length,
);

export const selectIsFavourite = (mealId: string) => (state: RootState) =>
  Boolean(state.favourites.items[mealId]);
