import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  type ImageSourcePropType,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch } from '../../../app/hooks';
import type { RecipeSharedParamList } from '../../../navigation/types';
import { useTheme } from '../../../shared/theme/useTheme';
import { Card, EmptyState, ErrorState, Icon, Skeleton } from '../../../shared/ui';
import { useToggleFavourite } from '../../favourites/hooks/useToggleFavourite';
import { removeNote } from '../../notes/notesSlice';
import { resolvePhotoUri } from '../../notes/photo.service';
import { useMealDetails } from '../hooks/useMealDetails';
import { resolveMealImageSource } from '../mealThumbnails';

export function DetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RecipeSharedParamList, 'Details'>>();
  const route = useRoute<RouteProp<RecipeSharedParamList, 'Details'>>();
  const { mealId } = route.params;
  const { colors, radius, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();
  const { toggle } = useToggleFavourite();
  const { meal, isLoading, isError, refetch, isFavourite, note } = useMealDetails(mealId);
  const { width: windowWidth } = useWindowDimensions();
  const [previewSource, setPreviewSource] = useState<ImageSourcePropType | null>(null);
  const heroHeight = Math.min(Math.round(windowWidth * 0.75), 360);
  const heroDimensions = { width: windowWidth, height: heroHeight };

  const handleOpenEditor = () => {
    navigation.navigate('NoteEditor', {
      mealId,
      mealName: meal?.name,
    });
  };

  const handleDeleteNote = () => {
    Alert.alert(
      'Delete note and photo?',
      'Your personal note and dish photo for this recipe will be removed.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => dispatch(removeNote(mealId)),
        },
      ],
    );
  };

  const photoUri = note?.photoPath ? resolvePhotoUri(note.photoPath) : undefined;
  const hasNoteText = Boolean(note?.text && note.text.trim().length > 0);
  const hasNoteOrPhoto = hasNoteText || Boolean(photoUri);

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      {isLoading ? (
        <View style={{ paddingTop: spacing.xl }}>
          <Skeleton count={3} label="Loading recipe details..." />
        </View>
      ) : isError ? (
        <ErrorState
          title="Couldn't load recipe"
          message="Check your connection and try again."
          onRetry={refetch}
        />
      ) : !meal ? (
        <EmptyState
          icon="alert-circle"
          title="Recipe not found"
          message="This recipe is no longer available from TheMealDB."
          actionLabel="Go back"
          onAction={() => navigation.goBack()}
        />
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxl }}>
          <View style={[styles.heroContainer, heroDimensions]}>
            <Pressable
              onPress={() => setPreviewSource(resolveMealImageSource(meal.thumbnail))}
              accessibilityRole="button"
              accessibilityLabel={`Preview ${meal.name} photo`}
              style={heroDimensions}
            >
              <Image
                key={meal.id}
                source={resolveMealImageSource(meal.thumbnail)}
                style={[heroDimensions, { backgroundColor: colors.surfaceSubtle }]}
                resizeMode="cover"
              />
            </Pressable>
            <View style={[styles.heroOverlayControls, { padding: spacing.md }]}>
              <Pressable
                onPress={() => navigation.goBack()}
                accessibilityRole="button"
                accessibilityLabel="Go back"
                style={[
                  styles.circleAction,
                  { backgroundColor: colors.surface, borderRadius: radius.pill },
                ]}
              >
                <Icon name="chevron-left" size={22} color={colors.text} />
              </Pressable>

              <Pressable
                testID="favourite-toggle"
                onPress={() =>
                  toggle({
                    id: meal.id,
                    name: meal.name,
                    thumbnail: meal.thumbnail,
                    category: meal.category,
                  })
                }
                accessibilityRole="button"
                accessibilityLabel={
                  isFavourite ? 'Remove from favourites' : 'Save to favourites'
                }
                style={[
                  styles.circleAction,
                  { backgroundColor: colors.surface, borderRadius: radius.pill },
                ]}
              >
                <Icon
                  name="heart"
                  size={20}
                  color={isFavourite ? colors.primary : colors.muted}
                />
              </Pressable>
            </View>
          </View>

          <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.lg }}>
            <Text style={[typography.title, { color: colors.text }]}>{meal.name}</Text>

            <View style={[styles.tagRow, { marginTop: spacing.sm, marginBottom: spacing.lg }]}>
              {meal.category ? (
                <View
                  style={[
                    styles.tag,
                    {
                      backgroundColor: colors.primarySoft,
                      borderRadius: radius.pill,
                      paddingHorizontal: spacing.md,
                      paddingVertical: spacing.xs,
                      marginRight: spacing.sm,
                    },
                  ]}
                >
                  <Text style={[typography.caption, { color: colors.primary, fontWeight: '600' }]}>
                    {meal.category}
                  </Text>
                </View>
              ) : null}
              {meal.area ? (
                <View
                  style={[
                    styles.tag,
                    {
                      backgroundColor: colors.surfaceSubtle,
                      borderRadius: radius.pill,
                      paddingHorizontal: spacing.md,
                      paddingVertical: spacing.xs,
                    },
                  ]}
                >
                  <Text style={[typography.caption, { color: colors.muted, fontWeight: '600' }]}>
                    {meal.area}
                  </Text>
                </View>
              ) : null}
            </View>

            {isFavourite ? (
              <Card style={{ marginBottom: spacing.lg }}>
                <View style={styles.noteHeader}>
                  <Text style={[typography.heading, { color: colors.text }]}>My notes</Text>
                  <View style={styles.noteActions}>
                    <Pressable
                      testID="edit-note-button"
                      onPress={handleOpenEditor}
                      accessibilityRole="button"
                      accessibilityLabel="Edit personal note and photo"
                      style={styles.iconButton}
                    >
                      <Icon name="edit-2" size={18} color={colors.primary} />
                    </Pressable>
                    {hasNoteOrPhoto ? (
                      <Pressable
                        onPress={handleDeleteNote}
                        accessibilityRole="button"
                        accessibilityLabel="Delete personal note and photo"
                        style={styles.iconButton}
                      >
                        <Icon name="trash-2" size={18} color={colors.danger} />
                      </Pressable>
                    ) : null}
                  </View>
                </View>

                {hasNoteOrPhoto ? (
                  <View style={{ marginTop: spacing.sm }}>
                    {hasNoteText ? (
                      <Text style={[typography.body, { color: colors.text }]}>
                        {note?.text}
                      </Text>
                    ) : null}

                    {photoUri ? (
                      <Pressable
                        onPress={() => setPreviewSource({ uri: photoUri })}
                        accessibilityRole="button"
                        accessibilityLabel="Preview dish photo"
                        style={[styles.photoRow, { marginTop: spacing.md }]}
                      >
                        <Image
                          source={{ uri: photoUri }}
                          style={[
                            styles.noteThumb,
                            {
                              borderRadius: radius.md,
                              backgroundColor: colors.surfaceSubtle,
                            },
                          ]}
                          resizeMode="cover"
                        />
                        <View style={{ marginLeft: spacing.md, flex: 1 }}>
                          <Text style={[typography.body, { color: colors.text, fontWeight: '600' }]}>
                            My photo
                          </Text>
                          <Text style={[typography.caption, { color: colors.muted }]}>
                            Tap to view full size
                          </Text>
                        </View>
                      </Pressable>
                    ) : null}
                  </View>
                ) : (
                  <Pressable
                    testID="add-note-prompt"
                    onPress={handleOpenEditor}
                    accessibilityRole="button"
                    accessibilityLabel="Tap to add a note or photo"
                    style={[styles.addNotePrompt, { marginTop: spacing.xs }]}
                  >
                    <Text style={[typography.body, { color: colors.primary }]}>
                      Tap to add a note and dish photo
                    </Text>
                  </Pressable>
                )}
              </Card>
            ) : (
              <Pressable
                onPress={() =>
                  toggle({
                    id: meal.id,
                    name: meal.name,
                    thumbnail: meal.thumbnail,
                    category: meal.category,
                  })
                }
                accessibilityRole="button"
                accessibilityLabel="Save this recipe to attach your own note and photo"
                style={[
                  styles.dashedPrompt,
                  {
                    borderColor: colors.primary,
                    backgroundColor: colors.primarySoft,
                    borderRadius: radius.lg,
                    padding: spacing.md,
                    marginBottom: spacing.lg,
                  },
                ]}
              >
                <Icon name="heart" size={18} color={colors.primary} />
                <Text
                  style={[
                    typography.body,
                    { color: colors.primary, marginLeft: spacing.sm, flex: 1 },
                  ]}
                >
                  Save this recipe to attach your own note and photo.
                </Text>
              </Pressable>
            )}

            <Text style={[typography.heading, { color: colors.text, marginBottom: spacing.sm }]}>
              Ingredients
            </Text>
            <Card style={{ marginBottom: spacing.lg }}>
              {meal.ingredients.map((item, idx) => (
                <View
                  key={`${item.name}-${idx}`}
                  style={[
                    styles.ingredientRow,
                    {
                      borderBottomColor: colors.border,
                      borderBottomWidth: idx === meal.ingredients.length - 1 ? 0 : 1,
                      paddingVertical: spacing.sm,
                    },
                  ]}
                >
                  <Text style={[typography.body, { color: colors.text, flex: 1 }]}>
                    {item.name}
                  </Text>
                  <Text style={[typography.body, { color: colors.muted }]}>{item.measure}</Text>
                </View>
              ))}
            </Card>

            <Text style={[typography.heading, { color: colors.text, marginBottom: spacing.sm }]}>
              Method
            </Text>
            <Card>
              <Text style={[typography.body, { color: colors.text, lineHeight: 24 }]}>
                {meal.instructions}
              </Text>
            </Card>
          </View>
        </ScrollView>
      )}

      <Modal
        visible={Boolean(previewSource)}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewSource(null)}
      >
        <View style={[styles.modalBackdrop, { backgroundColor: colors.overlay }]}>
          <Pressable
            onPress={() => setPreviewSource(null)}
            accessibilityRole="button"
            accessibilityLabel="Close photo preview"
            style={[
              styles.modalClose,
              { backgroundColor: colors.surface, borderRadius: radius.pill },
            ]}
          >
            <Icon name="x" size={22} color={colors.text} />
          </Pressable>
          {previewSource ? (
            <Image source={previewSource} style={styles.fullPhoto} resizeMode="contain" />
          ) : null}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  heroContainer: {
    position: 'relative',
    overflow: 'hidden',
  },
  heroOverlayControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleAction: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    alignSelf: 'flex-start',
  },
  noteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  noteActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -8,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
  },
  noteThumb: {
    width: 68,
    height: 68,
  },
  addNotePrompt: {
    minHeight: 48,
    justifyContent: 'center',
  },
  dashedPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    minHeight: 56,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalClose: {
    position: 'absolute',
    top: 48,
    right: 24,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  fullPhoto: {
    width: '100%',
    height: '75%',
  },
});
