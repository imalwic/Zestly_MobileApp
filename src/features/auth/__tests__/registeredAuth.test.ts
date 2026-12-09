import {
  clearAuthToken,
  findRegisteredAccount,
  getAuthToken,
  getLocalSessionUser,
  saveAuthToken,
  saveLocalSessionUser,
  saveRegisteredAccount,
} from '../../../shared/services/keychain';

describe('registered account secure storage', () => {
  it('stores and authenticates a registered user and restores local session', async () => {
    await saveRegisteredAccount({
      id: 901,
      username: 'imal_user',
      firstName: 'Imal',
      lastName: 'Perera',
      email: 'imal@example.com',
      password: 'Password1',
    });

    const invalid = await findRegisteredAccount('imal_user', 'WrongPass1');
    expect(invalid).toBeNull();

    const matched = await findRegisteredAccount('imal_user', 'Password1');
    expect(matched).toEqual({
      id: 901,
      username: 'imal_user',
      firstName: 'Imal',
      lastName: 'Perera',
      email: 'imal@example.com',
    });

    if (matched) {
      await saveAuthToken(`local-session-${matched.id}`);
      await saveLocalSessionUser(matched);
    }

    expect(await getAuthToken()).toBe('local-session-901');
    expect(await getLocalSessionUser()).toEqual(matched);

    await clearAuthToken();
    expect(await getAuthToken()).toBeNull();
    expect(await getLocalSessionUser()).toBeNull();
  });
});
