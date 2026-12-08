import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch } from '../../../app/hooks';
import type { RecipeSharedParamList } from '../../../navigation/types';
import { useTheme } from '../../../shared/theme/useTheme';
import { Button, Card, Icon } from '../../../shared/ui';
import { PhotoPicker } from '../components/PhotoPicker';
import { useNotePhoto } from '../hooks/useNotePhoto';
import { NOTE_MAX_LENGTH, noteSchema } from '../noteSchema';
import { setNote } from '../notesSlice';

export function NoteEditorScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RecipeSharedParamList, 'NoteEditor'>>();
  const route = useRoute<RouteProp<RecipeSharedParamList, 'NoteEditor'>>();
  const { mealId, mealName } = route.params;
  const { colors, radius, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();

  const {
    noteText,
    photoUri,
    cameraUnavailable,
    cameraBlockedModalVisible,
    setCameraBlockedModalVisible,
    photoError,
    isSavingPhoto,
    pickFromCamera,
    pickFromGallery,
    openAppSettings,
    handleRemovePhoto,
  } = useNotePhoto(mealId);

  const [text, setText] = useState(noteText);
  const [textError, setTextError] = useState<string | null>(null);

  const handleSave = () => {
    const trimmed = text.trim();
    if (trimmed.length === 0 && photoUri) {
      navigation.goBack();
      return;
    }

    const parsed = noteSchema.safeParse({ text });
    if (!parsed.success) {
      setTextError(parsed.error.issues[0]?.message ?? 'Note must be 1-200 characters');
      return;
    }

    setTextError(null);
    dispatch(setNote({ mealId, text: parsed.data.text }));
    navigation.goBack();
  };

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View
          style={[
            styles.header,
            {
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.sm,
              borderBottomColor: colors.border,
            },
          ]}
        >
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtn}
          >
            <Icon name="chevron-left" size={24} color={colors.text} />
          </Pressable>
          <Text style={[typography.heading, { color: colors.text, flex: 1 }]}>
            Note &amp; photo
          </Text>
          <Pressable
            onPress={handleSave}
            accessibilityRole="button"
            accessibilityLabel="Save note"
            style={styles.headerSave}
          >
            <Text style={[typography.heading, { color: colors.primary }]}>Save</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={{ padding: spacing.lg }}
          keyboardShouldPersistTaps="handled"
        >
          {mealName ? (
            <Text style={[typography.body, { color: colors.muted, marginBottom: spacing.lg }]}>
              {mealName}
            </Text>
          ) : null}

          <View style={{ marginBottom: spacing.lg }}>
            <Text
              style={[
                typography.caption,
                styles.sectionLabel,
                { color: colors.muted, marginBottom: spacing.xs },
              ]}
            >
              YOUR NOTE
            </Text>
            <View
              style={[
                styles.textAreaContainer,
                {
                  backgroundColor: colors.surface,
                  borderColor: textError ? colors.danger : colors.border,
                  borderRadius: radius.md,
                  padding: spacing.md,
                },
              ]}
            >
              <TextInput
                testID="note-input"
                multiline
                placeholder="Less lemon next time. Roast the fennel 10 min longer."
                placeholderTextColor={colors.muted}
                value={text}
                onChangeText={(val) => {
                  setText(val);
                  if (textError) setTextError(null);
                }}
                maxLength={NOTE_MAX_LENGTH + 20}
                textAlignVertical="top"
                style={[typography.body, styles.textArea, { color: colors.text }]}
              />
              <Text
                style={[
                  typography.caption,
                  {
                    color: text.trim().length > NOTE_MAX_LENGTH ? colors.danger : colors.muted,
                    textAlign: 'right',
                    marginTop: spacing.xs,
                  },
                ]}
              >
                {text.trim().length} / {NOTE_MAX_LENGTH}
              </Text>
            </View>
            {textError ? (
              <View style={[styles.errorRow, { marginTop: spacing.xs }]}>
                <Icon name="alert-circle" size={14} color={colors.danger} />
                <Text style={[typography.caption, { color: colors.danger, marginLeft: spacing.xs }]}>
                  {textError}
                </Text>
              </View>
            ) : null}
          </View>

          <PhotoPicker
            photoUri={photoUri}
            cameraUnavailable={cameraUnavailable}
            isSavingPhoto={isSavingPhoto}
            photoError={photoError}
            onPickCamera={pickFromCamera}
            onPickGallery={pickFromGallery}
            onRemovePhoto={handleRemovePhoto}
            onOpenSettings={openAppSettings}
          />

          <Button
            testID="note-save"
            label="Save changes"
            onPress={handleSave}
            loading={isSavingPhoto}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={cameraBlockedModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCameraBlockedModalVisible(false)}
      >
        <View style={[styles.modalBackdrop, { backgroundColor: colors.overlay }]}>
          <Card style={styles.modalCard}>
            <View
              style={[
                styles.modalIconCircle,
                {
                  backgroundColor: colors.dangerSoft,
                  borderRadius: radius.pill,
                  marginBottom: spacing.md,
                },
              ]}
            >
              <Icon name="camera" size={24} color={colors.danger} />
            </View>
            <Text style={[typography.heading, { color: colors.text, textAlign: 'center' }]}>
              Camera access is off
            </Text>
            <Text
              style={[
                typography.body,
                {
                  color: colors.muted,
                  textAlign: 'center',
                  marginTop: spacing.xs,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              Allow camera access in Settings to take photos, or pick one from your gallery.
            </Text>
            <Button label="Open settings" onPress={openAppSettings} />
            <View style={{ height: spacing.sm }} />
            <Button label="Use gallery instead" variant="outline" onPress={pickFromGallery} />
            <View style={{ height: spacing.xs }} />
            <Button
              label="Not now"
              variant="ghost"
              onPress={() => setCameraBlockedModalVisible(false)}
            />
          </Card>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    minHeight: 56,
  },
  backBtn: {
    width: 48,
    height: 48,
    marginLeft: -12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSave: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  sectionLabel: {
    fontWeight: '600',
    letterSpacing: 0.6,
  },
  textAreaContainer: {
    borderWidth: 1,
  },
  textArea: {
    minHeight: 112,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
  },
  modalIconCircle: {
    width: 56,
    height: 56,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
