import * as SecureStore from 'expo-secure-store';

const AUTH_TOKEN_KEY = 'zestly_auth_token';

/** Saves the DummyJSON access token in Android Keystore / iOS Keychain via expo-secure-store. */
export async function saveAuthToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
}

/** Reads the persisted access token from secure storage, or null if absent. */
export async function getAuthToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

/** Removes the access token from secure storage on logout or 401 expiry. */
export async function clearAuthToken(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
  } catch {
    // Ignore missing entry errors during logout cleanup.
  }
}
