import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Animated, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../shared/theme/useTheme';
import { BrandLogo } from '../shared/ui';

/** Branded animated opening screen shown while restoring state and session. */
export function OpeningSplash() {
  const { colors, spacing, typography } = useTheme();
  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [scaleAnim] = useState(() => new Animated.Value(0.88));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View
        style={[
          styles.brandBlock,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <BrandLogo size={116} />
        <Text
          style={[
            typography.title,
            styles.wordmark,
            { color: colors.text, marginTop: spacing.lg },
          ]}
        >
          Zestly
        </Text>
        <Text
          style={[
            typography.body,
            styles.tagline,
            { color: colors.muted, marginTop: spacing.xs },
          ]}
        >
          Discover recipes. Make every dish yours.
        </Text>
      </Animated.View>

      <View style={[styles.footer, { bottom: spacing.xxl }]}>
        <ActivityIndicator size="small" color={colors.primary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  brandBlock: {
    alignItems: 'center',
  },
  wordmark: {
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.4,
  },
  tagline: {
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    alignItems: 'center',
  },
});
