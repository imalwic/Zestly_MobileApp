import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/useTheme';

interface SkeletonListProps {
  count?: number;
  label?: string;
}

/** Loading skeleton cards matching MealCard layout. */
export function Skeleton({ count = 4, label = 'Loading recipes...' }: SkeletonListProps) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <View style={{ paddingHorizontal: spacing.lg }}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: radius.lg,
              padding: spacing.md,
              marginBottom: spacing.md,
            },
          ]}
        >
          <View
            style={[
              styles.thumb,
              { backgroundColor: colors.skeleton, borderRadius: radius.md },
            ]}
          />
          <View style={[styles.lines, { marginLeft: spacing.md }]}>
            <View
              style={[
                styles.lineLong,
                { backgroundColor: colors.skeleton, borderRadius: radius.sm },
              ]}
            />
            <View
              style={[
                styles.lineShort,
                {
                  backgroundColor: colors.skeleton,
                  borderRadius: radius.sm,
                  marginTop: spacing.sm,
                },
              ]}
            />
            <View
              style={[
                styles.lineTiny,
                {
                  backgroundColor: colors.skeleton,
                  borderRadius: radius.sm,
                  marginTop: spacing.sm,
                },
              ]}
            />
          </View>
        </View>
      ))}
      {label ? (
        <Text
          style={[
            typography.caption,
            { color: colors.muted, textAlign: 'center', marginTop: spacing.xs },
          ]}
        >
          {label}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  thumb: {
    width: '24%',
    aspectRatio: 1,
  },
  lines: {
    flex: 1,
  },
  lineLong: {
    height: 16,
    width: '82%',
  },
  lineShort: {
    height: 14,
    width: '48%',
  },
  lineTiny: {
    height: 12,
    width: '32%',
  },
});
