import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage adapter for redux-persist (favourites, notes metadata, and theme settings).
 * Never used for authentication tokens, which stay in expo-secure-store.
 */
export const reduxStorage = {
  setItem: async (key: string, value: string): Promise<void> => {
    await AsyncStorage.setItem(key, value);
  },
  getItem: async (key: string): Promise<string | null> => {
    return AsyncStorage.getItem(key);
  },
  removeItem: async (key: string): Promise<void> => {
    await AsyncStorage.removeItem(key);
  },
};
