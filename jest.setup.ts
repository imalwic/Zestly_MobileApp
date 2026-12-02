/// <reference types="jest" />
jest.mock('@react-native-async-storage/async-storage', () => {
  const map = new Map<string, string>();
  return {
    __esModule: true,
    default: {
      setItem: jest.fn(async (key: string, value: string) => {
        map.set(key, value);
      }),
      getItem: jest.fn(async (key: string) => {
        return map.get(key) ?? null;
      }),
      removeItem: jest.fn(async (key: string) => {
        map.delete(key);
      }),
      clear: jest.fn(async () => {
        map.clear();
      }),
    },
  };
});

jest.mock('expo-secure-store', () => {
  const map = new Map<string, string>();
  return {
    __esModule: true,
    setItemAsync: jest.fn(async (key: string, value: string) => {
      map.set(key, value);
    }),
    getItemAsync: jest.fn(async (key: string) => {
      return map.get(key) ?? null;
    }),
    deleteItemAsync: jest.fn(async (key: string) => {
      map.delete(key);
    }),
    isAvailableAsync: jest.fn(async () => true),
  };
});

jest.mock('expo-image-picker', () => ({
  __esModule: true,
  PermissionStatus: {
    GRANTED: 'granted',
    DENIED: 'denied',
    UNDETERMINED: 'undetermined',
  },
  getCameraPermissionsAsync: jest.fn(async () => ({
    status: 'granted',
    granted: true,
    canAskAgain: true,
    expires: 'never',
  })),
  requestCameraPermissionsAsync: jest.fn(async () => ({
    status: 'granted',
    granted: true,
    canAskAgain: true,
    expires: 'never',
  })),
  getMediaLibraryPermissionsAsync: jest.fn(async () => ({
    status: 'granted',
    granted: true,
    canAskAgain: true,
    expires: 'never',
  })),
  requestMediaLibraryPermissionsAsync: jest.fn(async () => ({
    status: 'granted',
    granted: true,
    canAskAgain: true,
    expires: 'never',
  })),
  launchCameraAsync: jest.fn(async () => ({ canceled: true, assets: null })),
  launchImageLibraryAsync: jest.fn(async () => ({ canceled: true, assets: null })),
}));

jest.mock('expo-file-system', () => {
  const files = new Map<string, string>();
  const dirs = new Set<string>(['file:///mock-docs', 'file:///mock-cache']);

  const joinUris = (...parts: (string | { uri: string })[]): string => {
    const strs = parts.map((p) => (typeof p === 'string' ? p : p.uri));
    return strs
      .map((s, idx) => {
        if (idx === 0) return s.replace(/\/+$/, '');
        return s.replace(/^\/+|\/+$/g, '');
      })
      .filter(Boolean)
      .join('/');
  };

  class MockDirectory {
    uri: string;
    constructor(...uris: (string | { uri: string })[]) {
      this.uri = joinUris(...uris);
    }
    get exists(): boolean {
      return dirs.has(this.uri);
    }
    get name(): string {
      return this.uri.split('/').pop() ?? '';
    }
    create(): void {
      dirs.add(this.uri);
    }
    list(): MockFile[] {
      const prefix = this.uri.endsWith('/') ? this.uri : `${this.uri}/`;
      const result: MockFile[] = [];
      for (const fileUri of files.keys()) {
        if (fileUri.startsWith(prefix)) {
          const rest = fileUri.slice(prefix.length);
          if (!rest.includes('/')) {
            result.push(new MockFile(fileUri));
          }
        }
      }
      return result;
    }
    delete(): void {
      dirs.delete(this.uri);
    }
  }

  class MockFile {
    uri: string;
    constructor(...uris: (string | { uri: string })[]) {
      this.uri = joinUris(...uris);
    }
    get exists(): boolean {
      return files.has(this.uri);
    }
    get name(): string {
      return this.uri.split('/').pop() ?? '';
    }
    create(): void {
      files.set(this.uri, '');
    }
    async copy(destination: MockFile): Promise<void> {
      const content = files.get(this.uri) ?? 'mock-image-bytes';
      files.set(destination.uri, content);
    }
    delete(): void {
      files.delete(this.uri);
    }
  }

  return {
    __esModule: true,
    Paths: {
      document: new MockDirectory('file:///mock-docs'),
      cache: new MockDirectory('file:///mock-cache'),
    },
    Directory: MockDirectory,
    File: MockFile,
    __mockResetFs: () => {
      files.clear();
      dirs.clear();
      dirs.add('file:///mock-docs');
      dirs.add('file:///mock-cache');
    },
    __mockSeedFile: (uri: string, content = 'mock') => {
      files.set(uri, content);
    },
  };
});

jest.mock('@expo/vector-icons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Feather: ({ name }: { name: string }) => React.createElement(Text, null, name),
  };
});
