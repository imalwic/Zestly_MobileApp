import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/useTheme';

interface UserAvatarProps {
  uri?: string;
  initials: string;
  size?: number;
}

/** Circular user avatar showing the profile photo if set, or initials fallback. */
export function UserAvatar({ uri, initials, size = 44 }: UserAvatarProps) {
  const { colors, radius, typography } = useTheme();
  const fontSize = Math.max(14, Math.round(size * 0.36));

  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={{
          width: size,
          height: size,
          borderRadius: radius.pill,
          backgroundColor: colors.surfaceSubtle,
        }}
        resizeMode="cover"
        accessibilityLabel="Profile picture"
      />
    );
  }

  return (
    <View
      style={[
        styles.fallback,
        {
          width: size,
          height: size,
          borderRadius: radius.pill,
          backgroundColor: colors.primary,
        },
      ]}
    >
      <Text
        style={[
          typography.heading,
          {
            color: colors.onPrimary,
            fontSize,
            lineHeight: fontSize + 4,
          },
        ]}
      >
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
