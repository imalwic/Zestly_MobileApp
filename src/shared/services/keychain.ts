import * as SecureStore from 'expo-secure-store';
import type { AuthUser } from '../../features/auth/types';

const AUTH_TOKEN_KEY = 'zestly_auth_token';
const REGISTERED_USERS_KEY = 'zestly_registered_users';
const LOCAL_SESSION_USER_KEY = 'zestly_local_session_user';

export interface StoredRegisteredAccount extends AuthUser {
  password: string;
}

/** Saves the session access token in Android Keystore / iOS Keychain via expo-secure-store. */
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

/** Removes the access token and local session marker on logout or 401 expiry. */
export async function clearAuthToken(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
    await SecureStore.deleteItemAsync(LOCAL_SESSION_USER_KEY);
  } catch {
    // Ignore missing entry errors during logout cleanup.
  }
}

/** Persists a newly registered account securely so the user can log in after registering. */
export async function saveRegisteredAccount(account: StoredRegisteredAccount): Promise<void> {
  const existingRaw = await SecureStore.getItemAsync(REGISTERED_USERS_KEY);
  const existing: StoredRegisteredAccount[] = existingRaw
    ? (JSON.parse(existingRaw) as StoredRegisteredAccount[])
    : [];
  const filtered = existing.filter(
    (item) => item.username.toLowerCase() !== account.username.toLowerCase(),
  );
  filtered.push(account);
  await SecureStore.setItemAsync(REGISTERED_USERS_KEY, JSON.stringify(filtered));
}

/** Looks up a locally registered account matching username and password. */
export async function findRegisteredAccount(
  username: string,
  password: string,
): Promise<AuthUser | null> {
  try {
    const raw = await SecureStore.getItemAsync(REGISTERED_USERS_KEY);
    if (!raw) return null;
    const accounts = JSON.parse(raw) as StoredRegisteredAccount[];
    const match = accounts.find(
      (item) =>
        item.username.toLowerCase() === username.trim().toLowerCase() &&
        item.password === password,
    );
    if (!match) return null;
    return {
      id: match.id,
      username: match.username,
      firstName: match.firstName,
      lastName: match.lastName,
      email: match.email,
    };
  } catch {
    return null;
  }
}

/** Stores the active user profile for a locally registered session in SecureStore. */
export async function saveLocalSessionUser(user: AuthUser): Promise<void> {
  await SecureStore.setItemAsync(LOCAL_SESSION_USER_KEY, JSON.stringify(user));
}

/** Restores the active user profile for a locally registered session from SecureStore. */
export async function getLocalSessionUser(): Promise<AuthUser | null> {
  try {
    const raw = await SecureStore.getItemAsync(LOCAL_SESSION_USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}
