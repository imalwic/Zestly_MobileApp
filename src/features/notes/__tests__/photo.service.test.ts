import { configureStore } from '@reduxjs/toolkit';
import { Directory, File, Paths } from 'expo-file-system';
import { favouritesReducer, removeFavourite } from '../../favourites/favouritesSlice';
import { notesReducer, removePhoto } from '../notesSlice';
import {
  NOTE_PHOTOS_DIR_NAME,
  photoCleanupListener,
  resolvePhotoUri,
  savePhotoForMeal,
  sweepOrphanPhotos,
} from '../photo.service';

interface MockFsModule {
  __mockResetFs: () => void;
  __mockSeedFile: (uri: string, content?: string) => void;
}

const mockFs = jest.requireMock('expo-file-system') as MockFsModule;

function createTestStore() {
  return configureStore({
    reducer: {
      favourites: favouritesReducer,
      notes: notesReducer,
    },
    middleware: (gdm) => gdm().concat(photoCleanupListener.middleware),
  });
}

describe('photo.service and cleanup listener', () => {
  beforeEach(() => {
    mockFs.__mockResetFs();
  });

  it('copies the picked file to app storage before dispatching setPhoto', async () => {
    const store = createTestStore();
    const tempUri = 'file:///mock-cache/camera-1.jpg';
    mockFs.__mockSeedFile(tempUri, 'photo-bytes');

    const relativePath = await savePhotoForMeal(tempUri, '52772', store.dispatch, 1000);

    expect(relativePath).toBe('note-photos/52772-1000.jpg');
    expect(store.getState().notes.byMealId['52772']?.photoPath).toBe(relativePath);
    expect(new File(resolvePhotoUri(relativePath)).exists).toBe(true);
  });

  it('deletes the old photo file when replaced by a newer photo', async () => {
    const store = createTestStore();
    mockFs.__mockSeedFile('file:///mock-cache/cam-1.jpg');
    mockFs.__mockSeedFile('file:///mock-cache/cam-2.jpg');

    const firstPath = await savePhotoForMeal('file:///mock-cache/cam-1.jpg', '52772', store.dispatch, 1000);
    expect(new File(resolvePhotoUri(firstPath)).exists).toBe(true);

    const secondPath = await savePhotoForMeal('file:///mock-cache/cam-2.jpg', '52772', store.dispatch, 2000);
    expect(new File(resolvePhotoUri(firstPath)).exists).toBe(false);
    expect(new File(resolvePhotoUri(secondPath)).exists).toBe(true);
  });

  it('deletes photo file on removePhoto and on removeFavourite', async () => {
    const store = createTestStore();
    mockFs.__mockSeedFile('file:///mock-cache/cam-a.jpg');
    mockFs.__mockSeedFile('file:///mock-cache/cam-b.jpg');

    const pathA = await savePhotoForMeal('file:///mock-cache/cam-a.jpg', '100', store.dispatch, 1000);
    store.dispatch(removePhoto('100'));
    expect(new File(resolvePhotoUri(pathA)).exists).toBe(false);

    const pathB = await savePhotoForMeal('file:///mock-cache/cam-b.jpg', '200', store.dispatch, 2000);
    store.dispatch(removeFavourite('200'));
    expect(new File(resolvePhotoUri(pathB)).exists).toBe(false);
  });

  it('sweeps only unreferenced orphan files from note-photos directory', () => {
    const dir = new Directory(Paths.document, NOTE_PHOTOS_DIR_NAME);
    dir.create();

    const referenced = new File(dir, '52772-1000.jpg');
    const orphan = new File(dir, '99999-9999.jpg');
    referenced.create();
    orphan.create();

    sweepOrphanPhotos({
      '52772': {
        text: 'Keep me',
        photoPath: 'note-photos/52772-1000.jpg',
        updatedAt: 1000,
      },
    });

    expect(referenced.exists).toBe(true);
    expect(orphan.exists).toBe(false);
  });
});
