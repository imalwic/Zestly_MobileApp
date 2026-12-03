import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { Button } from './Button';
import { Icon } from './Icon';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry: () => void;
  retryLabel?: string;
}

/** Error state with alert icon, clear message, and Retry action. */
export function ErrorState({
  title = "Couldn't load recipes",
  message = 'Check your connection and try again.',
  onRetry,
  retryLabel = 'Retry',
}: ErrorStateProps) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <View style={[styles.container, { padding: spacing.xl }]}>
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: colors.dangerSoft,
            borderRadius: radius.pill,
            marginBottom: spacing.lg,
          },
        ]}
      >
        <Icon name="alert-circle" size={28} color={colors.danger} />
      </View>
      <Text
        style={[
          typography.heading,
          styles.centeredText,
          { color: colors.text, marginBottom: spacing.xs },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          typography.body,
          styles.centeredText,
          { color: colors.muted, marginBottom: spacing.lg },
        ]}
      >
        {message}
      </Text>
      <Button label={retryLabel} onPress={onRetry} icon="refresh-cw" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 240,
  },
  iconCircle: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centeredText: {
    textAlign: 'center',
  },
});
