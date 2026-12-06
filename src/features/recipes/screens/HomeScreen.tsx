import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../../../app/hooks';
import type { HomeStackParamList, MainTabParamList } from '../../../navigation/types';
import { useTheme } from '../../../shared/theme/useTheme';
import { Chip, EmptyState, ErrorState, MealCard, Skeleton, UserAvatar } from '../../../shared/ui';
import { selectEffectiveUser } from '../../auth/selectors';
import { useToggleFavourite } from '../../favourites/hooks/useToggleFavourite';
import { useMealsByCategory } from '../hooks/useMealsByCategory';

type Props = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'HomeList'>,
  BottomTabScreenProps<MainTabParamList>
>;

export function HomeScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const user = useAppSelector(selectEffectiveUser);
  const favourites = useAppSelector((state) => state.favourites.items);
  const notesByMealId = useAppSelector((state) => state.notes.byMealId);
  const { toggle } = useToggleFavourite();

  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    meals,
    isLoading,
    isError,
    refetch,
  } = useMealsByCategory();

  const firstName = user?.firstName ?? 'Chef';
  const initial = firstName.charAt(0).toUpperCase() || 'C';

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <View style={[styles.header, { paddingHorizontal: spacing.lg, paddingTop: spacing.md }]}>
        <View style={styles.headerText}>
          <Text style={[typography.title, { color: colors.text }]}>Hello, {firstName}</Text>
          <Text style={[typography.body, { color: colors.muted, marginTop: 2 }]}>
            What are we cooking today?
          </Text>
        </View>
        <Pressable
          onPress={() => navigation.navigate('Profile')}
          accessibilityRole="button"
          accessibilityLabel={`Open profile for ${firstName}`}
          style={styles.avatarButton}
        >
          <UserAvatar uri={user?.avatarUri} initials={initial} size={44} />
        </Pressable>
      </View>

      {categories.length > 0 ? (
        <View style={{ marginVertical: spacing.md }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: spacing.lg }}
          >
            {categories.map((cat) => (
              <Chip
                key={cat.id}
                label={cat.name}
                selected={cat.name === selectedCategory}
                onPress={() => setSelectedCategory(cat.name)}
              />
            ))}
          </ScrollView>
        </View>
      ) : (
        <View style={{ height: spacing.md }} />
      )}

      <View style={styles.content}>
        {isLoading ? (
          <Skeleton count={4} label="Loading recipes..." />
        ) : isError ? (
          <ErrorState
            title="Couldn't load recipes"
            message="Check your connection and try again."
            onRetry={refetch}
          />
        ) : meals.length === 0 ? (
          <EmptyState
            icon="book-open"
            title="No recipes found"
            message={`No dishes are listed under ${selectedCategory} right now.`}
            actionLabel="Retry"
            onAction={refetch}
          />
        ) : (
          <FlatList
            data={meals}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              paddingHorizontal: spacing.lg,
              paddingBottom: spacing.xl,
            }}
            renderItem={({ item, index }) => {
              const isSaved = Boolean(favourites[item.id]);
              const note = notesByMealId[item.id];
              return (
                <MealCard
                  testID={`meal-card-${index}`}
                  title={item.name}
                  thumbnail={item.thumbnail}
                  category={item.category}
                  isSaved={isSaved}
                  hasNote={Boolean(note?.text.trim())}
                  hasPhoto={Boolean(note?.photoPath)}
                  onPress={() => navigation.navigate('Details', { mealId: item.id })}
                  onToggleFavourite={() => toggle(item)}
                />
              );
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  avatarButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
});
