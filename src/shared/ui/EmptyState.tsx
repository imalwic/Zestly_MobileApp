import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';

interface EmptyStateProps {
  icon?: IconName;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Friendly empty state with icon, explanation, and optional CTA. */
export function EmptyState({
  icon = 'book-open',
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <View style={[styles.container, { padding: spacing.xl }]}>
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: colors.primarySoft,
            borderRadius: radius.pill,
            marginBottom: spacing.lg,
          },
        ]}
      >
        <Icon name={icon} size={28} color={colors.primary} />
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
          { color: colors.muted, marginBottom: actionLabel ? spacing.lg : 0 },
        ]}
      >
        {message}
      </Text>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} />
      ) : null}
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
