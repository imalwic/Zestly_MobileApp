import { persistConfig } from '../store';

describe('redux-persist configuration', () => {
  it('whitelists exactly favourites, notes, and settings and excludes auth and API caches', () => {
    expect(persistConfig.whitelist).toEqual(['favourites', 'notes', 'settings']);
    expect(persistConfig.whitelist).not.toContain('auth');
    expect(persistConfig.whitelist).not.toContain('authApi');
    expect(persistConfig.whitelist).not.toContain('mealApi');
  });
});
