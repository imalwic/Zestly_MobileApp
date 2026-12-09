import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useState } from 'react';
import { useAuthSession } from '../features/auth/hooks/useAuthSession';
import { useTheme } from '../shared/theme/useTheme';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { OpeningSplash } from './OpeningSplash';
import type { RootParamList } from './types';

const RootStack = createNativeStackNavigator<RootParamList>();
const MIN_SPLASH_MS = 800;

export function RootNavigator() {
  const { status, restoreSession } = useAuthSession();
  const { colors, isDark } = useTheme();
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    void restoreSession();
    const timer = setTimeout(() => {
      setSplashDone(true);
    }, MIN_SPLASH_MS);
    return () => clearTimeout(timer);
  }, [restoreSession]);

  const navTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.primary,
      },
    };
  }, [colors, isDark]);

  if (status === 'checking' || !splashDone) {
    return <OpeningSplash />;
  }

  return (
    <NavigationContainer theme={navTheme}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {status === 'signedIn' ? (
          <RootStack.Screen name="Main" component={MainTabs} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthStack} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
