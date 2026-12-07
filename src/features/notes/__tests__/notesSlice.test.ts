import { removeFavourite } from '../../favourites/favouritesSlice';
import {
  notesReducer,
  removePhoto,
  setNote,
  setPhoto,
  type NotesState,
} from '../notesSlice';

describe('notesSlice', () => {
  it('sets note text while preserving existing photoPath', () => {
    const initial: NotesState = {
      byMealId: {
        '52772': {
          text: '',
          photoPath: 'note-photos/52772-1000.jpg',
          updatedAt: 1000,
        },
      },
    };
    const next = notesReducer(
      initial,
      setNote({ mealId: '52772', text: '  Less lemon next time  ', updatedAt: 2000 }),
    );
    expect(next.byMealId['52772']).toEqual({
      text: 'Less lemon next time',
      photoPath: 'note-photos/52772-1000.jpg',
      updatedAt: 2000,
    });
  });

  it('sets and removes a photo on a meal note', () => {
    const withNote = notesReducer(
      undefined,
      setNote({ mealId: '52772', text: 'Crispy skin', updatedAt: 1000 }),
    );
    const withPhoto = notesReducer(
      withNote,
      setPhoto({ mealId: '52772', photoPath: 'note-photos/52772-2000.jpg', updatedAt: 2000 }),
    );
    expect(withPhoto.byMealId['52772']?.photoPath).toBe('note-photos/52772-2000.jpg');

    const afterRemovePhoto = notesReducer(withPhoto, removePhoto('52772'));
    expect(afterRemovePhoto.byMealId['52772']?.photoPath).toBeUndefined();
    expect(afterRemovePhoto.byMealId['52772']?.text).toBe('Crispy skin');
  });

  it('clears note and photo when a favourite is removed', () => {
    const initial: NotesState = {
      byMealId: {
        '52772': {
          text: 'Great dinner',
          photoPath: 'note-photos/52772-2000.jpg',
          updatedAt: 2000,
        },
      },
    };
    const next = notesReducer(initial, removeFavourite('52772'));
    expect(next.byMealId['52772']).toBeUndefined();
  });
});
