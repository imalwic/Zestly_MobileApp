import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { useAppSelector } from './src/app/hooks';
import { persistor, store } from './src/app/store';
import { sweepOrphanPhotos } from './src/features/notes/photo.service';
import { sweepOrphanProfilePhotos } from './src/features/profile/profilePhoto.service';
import { RootNavigator } from './src/navigation/RootNavigator';
import { ThemeProvider } from './src/shared/theme/ThemeProvider';

function AppShell() {
  const themeMode = useAppSelector((state) => state.settings.themeMode);

  return (
    <ThemeProvider mode={themeMode}>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate
        loading={null}
        persistor={persistor}
        onBeforeLift={() => {
          sweepOrphanPhotos(store.getState().notes.byMealId);
          sweepOrphanProfilePhotos(store.getState().settings.profileOverride?.avatarPath);
        }}
      >
        <SafeAreaProvider>
          <AppShell />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}
