import { File } from 'expo-file-system';
import { rootReducer } from '../../../app/rootReducer';
import { setSignedIn } from '../../auth/authSlice';
import { selectEffectiveUser, selectHasCustomProfile } from '../../auth/selectors';
import {
  copyProfilePhotoToAppStorage,
  resolveProfilePhotoUri,
  sweepOrphanProfilePhotos,
} from '../profilePhoto.service';
import { profileSchema } from '../profileSchema';
import { clearProfileOverride, setProfileOverride, settingsReducer } from '../settingsSlice';

interface MockFsModule {
  __mockResetFs: () => void;
  __mockSeedFile: (uri: string, content?: string) => void;
}

const mockFs = jest.requireMock('expo-file-system') as MockFsModule;

describe('profile editing', () => {
  it('validates firstName, lastName, and email with trimming', () => {
    const valid = profileSchema.safeParse({
      firstName: '  Amaya  ',
      lastName: '  Perera  ',
      email: '  amaya@example.com  ',
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data).toEqual({
        firstName: 'Amaya',
        lastName: 'Perera',
        email: 'amaya@example.com',
      });
    }

    expect(
      profileSchema.safeParse({
        firstName: '',
        lastName: 'Perera',
        email: 'amaya@example.com',
      }).success,
    ).toBe(false);

    expect(
      profileSchema.safeParse({
        firstName: 'Amaya',
        lastName: 'Perera',
        email: 'not-an-email',
      }).success,
    ).toBe(false);
  });

  it('stores and clears profileOverride in settingsSlice', () => {
    const updated = settingsReducer(
      undefined,
      setProfileOverride({
        userId: 1,
        firstName: 'Amaya',
        lastName: 'Perera',
        email: 'amaya@example.com',
      }),
    );
    expect(updated.profileOverride).toEqual({
      userId: 1,
      firstName: 'Amaya',
      lastName: 'Perera',
      email: 'amaya@example.com',
    });

    const cleared = settingsReducer(updated, clearProfileOverride());
    expect(cleared.profileOverride).toBeNull();
  });

  it('overlays matching profileOverride on top of signed-in user in selectEffectiveUser', () => {
    let state = rootReducer(
      undefined,
      setSignedIn({
        id: 1,
        username: 'emilys',
        firstName: 'Emily',
        lastName: 'Johnson',
        email: 'emily@example.com',
      }),
    );

    expect(selectEffectiveUser(state)?.firstName).toBe('Emily');
    expect(selectHasCustomProfile(state)).toBe(false);

    state = rootReducer(
      state,
      setProfileOverride({
        userId: 1,
        firstName: 'Kavindi',
        lastName: 'Silva',
        email: 'kavindi@example.com',
        avatarPath: 'profile-photos/avatar-1-1000.jpg',
      }),
    );

    expect(selectEffectiveUser(state)).toEqual({
      id: 1,
      username: 'emilys',
      firstName: 'Kavindi',
      lastName: 'Silva',
      email: 'kavindi@example.com',
      avatarUri: resolveProfilePhotoUri('profile-photos/avatar-1-1000.jpg'),
    });
    expect(selectHasCustomProfile(state)).toBe(true);

    // A different user id should not inherit another user's override
    state = rootReducer(
      state,
      setSignedIn({
        id: 2,
        username: 'michaelw',
        firstName: 'Michael',
        lastName: 'Williams',
        email: 'michael@example.com',
      }),
    );
    expect(selectEffectiveUser(state)?.firstName).toBe('Michael');
    expect(selectHasCustomProfile(state)).toBe(false);
  });

  it('copies profile photos to app storage and sweeps unused avatars', async () => {
    mockFs.__mockResetFs();
    mockFs.__mockSeedFile('file:///mock-cache/avatar-new.jpg', 'img');
    mockFs.__mockSeedFile('file:///mock-docs/profile-photos/avatar-1-999.jpg', 'old');

    const activePath = await copyProfilePhotoToAppStorage('file:///mock-cache/avatar-new.jpg', 1, 2000);
    expect(activePath).toBe('profile-photos/avatar-1-2000.jpg');
    expect(new File(resolveProfilePhotoUri(activePath)).exists).toBe(true);

    sweepOrphanProfilePhotos(activePath);
    expect(new File(resolveProfilePhotoUri(activePath)).exists).toBe(true);
    expect(new File(resolveProfilePhotoUri('profile-photos/avatar-1-999.jpg')).exists).toBe(false);
  });
});
