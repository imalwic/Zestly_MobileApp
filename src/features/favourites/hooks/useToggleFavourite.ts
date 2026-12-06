import { useCallback } from 'react';
import { Alert } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { MealSummary } from '../../recipes/types';
import { addFavourite, removeFavourite } from '../favouritesSlice';

export function useToggleFavourite() {
  const dispatch = useAppDispatch();
  const favourites = useAppSelector((state) => state.favourites.items);
  const notesByMealId = useAppSelector((state) => state.notes.byMealId);

  const toggle = useCallback(
    (meal: MealSummary) => {
      const isSaved = Boolean(favourites[meal.id]);
      if (!isSaved) {
        dispatch(addFavourite(meal));
        return;
      }

      const note = notesByMealId[meal.id];
      const hasNoteOrPhoto = Boolean(note && (note.text.trim().length > 0 || note.photoPath));
      if (!hasNoteOrPhoto) {
        dispatch(removeFavourite(meal.id));
        return;
      }

      Alert.alert(
        'Remove from favourites?',
        'Your note and photo will be deleted.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: () => {
              dispatch(removeFavourite(meal.id));
            },
          },
        ],
      );
    },
    [dispatch, favourites, notesByMealId],
  );

  return { toggle };
}
