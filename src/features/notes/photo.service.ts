import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import { Directory, File, Paths } from 'expo-file-system';
import { removeFavourite } from '../favourites/favouritesSlice';
import { removeNote, removePhoto, setPhoto, type NotesState } from './notesSlice';
import type { FavouriteNote } from './types';

export const NOTE_PHOTOS_DIR_NAME = 'note-photos';

function getNotePhotosDirectory(): Directory {
  return new Directory(Paths.document, NOTE_PHOTOS_DIR_NAME);
}

/** Resolves a stored relative path (e.g. note-photos/52772-123.jpg) against the current document directory. */
export function resolvePhotoUri(relativePath: string): string {
  return new File(Paths.document, relativePath).uri;
}

/** Copies a temporary picked image into app documents storage and returns its relative path. */
export async function copyPhotoToAppStorage(
  tempUri: string,
  mealId: string,
  timestamp = Date.now(),
): Promise<string> {
  const dir = getNotePhotosDirectory();
  if (!dir.exists) {
    dir.create({ intermediates: true, idempotent: true });
  }

  const fileName = `${mealId}-${timestamp}.jpg`;
  const sourceFile = new File(tempUri);
  const destFile = new File(dir, fileName);

  await sourceFile.copy(destFile, { overwrite: true });
  return `${NOTE_PHOTOS_DIR_NAME}/${fileName}`;
}

/** Deletes a photo file if it exists; ignores IO errors so startup sweep can retry later. */
export function deletePhotoFile(relativePath: string): void {
  try {
    const file = new File(Paths.document, relativePath);
    if (file.exists) {
      file.delete();
    }
  } catch {
    // Delete errors are ignored intentionally; startup sweep cleans up later.
  }
}

/** Removes any files inside note-photos/ that are no longer referenced by notes state. */
export function sweepOrphanPhotos(byMealId: Record<string, FavouriteNote>): void {
  try {
    const dir = getNotePhotosDirectory();
    if (!dir.exists) return;

    const referencedPaths = new Set(
      Object.values(byMealId)
        .map((note) => note.photoPath)
        .filter((path): path is string => typeof path === 'string' && path.length > 0),
    );

    const entries = dir.list();
    for (const entry of entries) {
      if (entry instanceof File) {
        const relativePath = `${NOTE_PHOTOS_DIR_NAME}/${entry.name}`;
        if (!referencedPaths.has(relativePath)) {
          try {
            entry.delete();
          } catch {
            // Ignore individual deletion failure.
          }
        }
      }
    }
  } catch {
    // Ignore sweep errors if storage cannot be enumerated.
  }
}

/** Copies the picked file before dispatching setPhoto so state never references a missing file. */
export async function savePhotoForMeal(
  tempUri: string,
  mealId: string,
  dispatch: (action: ReturnType<typeof setPhoto>) => void,
  timestamp = Date.now(),
): Promise<string> {
  const relativePath = await copyPhotoToAppStorage(tempUri, mealId, timestamp);
  dispatch(setPhoto({ mealId, photoPath: relativePath, updatedAt: timestamp }));
  return relativePath;
}

interface NotesSliceStateContainer {
  notes: NotesState;
}

function collectReferencedPhotos(notes: NotesState): Set<string> {
  const paths = new Set<string>();
  for (const note of Object.values(notes.byMealId)) {
    if (note.photoPath) {
      paths.add(note.photoPath);
    }
  }
  return paths;
}

export const photoCleanupListener = createListenerMiddleware();

photoCleanupListener.startListening({
  matcher: isAnyOf(setPhoto, removePhoto, removeNote, removeFavourite),
  effect: (_action, listenerApi) => {
    const prevState = listenerApi.getOriginalState() as NotesSliceStateContainer;
    const nextState = listenerApi.getState() as NotesSliceStateContainer;

    const prevPaths = collectReferencedPhotos(prevState.notes);
    const nextPaths = collectReferencedPhotos(nextState.notes);

    for (const oldPath of prevPaths) {
      if (!nextPaths.has(oldPath)) {
        deletePhotoFile(oldPath);
      }
    }
  },
});
