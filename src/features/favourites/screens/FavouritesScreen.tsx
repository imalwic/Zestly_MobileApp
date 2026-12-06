import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../../../app/hooks';
import type { FavouritesStackParamList, MainTabParamList } from '../../../navigation/types';
import { useTheme } from '../../../shared/theme/useTheme';
import { EmptyState, MealCard } from '../../../shared/ui';
import { useToggleFavourite } from '../hooks/useToggleFavourite';
import { selectFavouritesList } from '../selectors';

type Props = CompositeScreenProps<
  NativeStackScreenProps<FavouritesStackParamList, 'FavouritesList'>,
  BottomTabScreenProps<MainTabParamList>
>;

export function FavouritesScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const favourites = useAppSelector(selectFavouritesList);
  const notesByMealId = useAppSelector((state) => state.notes.byMealId);
  const { toggle } = useToggleFavourite();

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <View style={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}>
        <Text style={[typography.title, { color: colors.text }]}>Favourites</Text>
        <Text style={[typography.caption, { color: colors.muted, marginTop: 2 }]}>
          {favourites.length} {favourites.length === 1 ? 'saved recipe' : 'saved recipes'}
        </Text>
      </View>

      {favourites.length === 0 ? (
        <EmptyState
          icon="heart"
          title="No saved recipes yet"
          message="Tap the heart on any recipe to save it here with your own cooking notes and photos."
          actionLabel="Browse recipes"
          onAction={() => navigation.navigate('Home', { screen: 'HomeList' })}
        />
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingHorizontal: spacing.lg,
            paddingBottom: spacing.xl,
          }}
          renderItem={({ item }) => {
            const note = notesByMealId[item.id];
            const hasNote = Boolean(note?.text.trim());
            const hasPhoto = Boolean(note?.photoPath);
            const snippet = hasNote
              ? note?.text
              : hasPhoto
                ? 'Photo attached — tap to add a note'
                : 'No note yet - tap to add one';

            return (
              <MealCard
                title={item.name}
                thumbnail={item.thumbnail}
                category={item.category}
                isSaved
                noteSnippet={snippet}
                hasNote={hasNote}
                hasPhoto={hasPhoto}
                onPress={() => navigation.navigate('Details', { mealId: item.id })}
                onToggleFavourite={() => toggle(item)}
              />
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
});
