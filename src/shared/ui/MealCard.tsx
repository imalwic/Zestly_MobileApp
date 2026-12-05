import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { resolveMealImageSource } from '../../features/recipes/mealThumbnails';
import { useTheme } from '../theme/useTheme';
import { Icon } from './Icon';

interface MealCardProps {
  title: string;
  thumbnail: string;
  category?: string;
  isSaved: boolean;
  noteSnippet?: string;
  hasNote?: boolean;
  hasPhoto?: boolean;
  onPress: () => void;
  onToggleFavourite?: () => void;
  testID?: string;
  favouriteTestID?: string;
}

/** Responsive recipe summary card with saved/note/photo indicators. */
export function MealCard({
  title,
  thumbnail,
  category,
  isSaved,
  noteSnippet,
  hasNote = false,
  hasPhoto = false,
  onPress,
  onToggleFavourite,
  testID,
  favouriteTestID,
}: MealCardProps) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Open recipe ${title}`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: radius.lg,
          padding: spacing.md,
          marginBottom: spacing.md,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <Image
        source={resolveMealImageSource(thumbnail)}
        style={[
          styles.thumbnail,
          {
            borderRadius: radius.md,
            backgroundColor: colors.surfaceSubtle,
          },
        ]}
        resizeMode="cover"
      />
      <View style={[styles.body, { marginLeft: spacing.md }]}>
        <View style={styles.topRow}>
          <Text
            numberOfLines={2}
            style={[typography.heading, styles.title, { color: colors.text }]}
          >
            {title}
          </Text>
          {onToggleFavourite ? (
            <Pressable
              testID={favouriteTestID}
              onPress={(e) => {
                e.stopPropagation();
                onToggleFavourite();
              }}
              accessibilityRole="button"
              accessibilityLabel={
                isSaved ? `Remove ${title} from favourites` : `Save ${title} to favourites`
              }
              hitSlop={6}
              style={styles.heartButton}
            >
              <Icon
                name="heart"
                size={20}
                color={isSaved ? colors.primary : colors.muted}
              />
            </Pressable>
          ) : (
            <View style={styles.heartStatic}>
              <Icon
                name="heart"
                size={18}
                color={isSaved ? colors.primary : colors.muted}
              />
            </View>
          )}
        </View>

        {category ? (
          <View
            style={[
              styles.badge,
              {
                backgroundColor: colors.surfaceSubtle,
                borderRadius: radius.sm,
                paddingHorizontal: spacing.sm,
                paddingVertical: 2,
                marginTop: spacing.xs,
              },
            ]}
          >
            <Text style={[typography.caption, { color: colors.muted }]}>{category}</Text>
          </View>
        ) : null}

        <View style={[styles.footerRow, { marginTop: spacing.sm }]}>
          {noteSnippet ? (
            <Text
              numberOfLines={2}
              style={[typography.caption, { color: colors.muted, flex: 1 }]}
            >
              {noteSnippet}
            </Text>
          ) : (
            <Text
              style={[
                typography.caption,
                { color: isSaved ? colors.primary : colors.muted, flex: 1 },
              ]}
            >
              {isSaved ? 'Saved' : 'Not saved yet'}
            </Text>
          )}

          {(hasPhoto || hasNote) && (
            <View style={styles.indicators}>
              {hasPhoto ? (
                <View style={{ marginLeft: spacing.xs }}>
                  <Icon name="camera" size={14} color={colors.primary} />
                </View>
              ) : null}
              {hasNote ? (
                <View style={{ marginLeft: spacing.xs }}>
                  <Icon name="edit-2" size={14} color={colors.primary} />
                </View>
              ) : null}
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    minHeight: 96,
  },
  thumbnail: {
    width: '24%',
    aspectRatio: 1,
  },
  body: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    marginRight: 4,
  },
  heartButton: {
    width: 48,
    height: 48,
    marginTop: -10,
    marginRight: -10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartStatic: {
    paddingLeft: 8,
    paddingTop: 2,
  },
  badge: {
    alignSelf: 'flex-start',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  indicators: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
