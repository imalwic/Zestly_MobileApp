import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../../shared/theme/useTheme';
import { Button, Icon } from '../../../shared/ui';

interface PhotoPickerProps {
  photoUri?: string;
  cameraUnavailable: boolean;
  isSavingPhoto: boolean;
  photoError: string | null;
  onPickCamera: () => void;
  onPickGallery: () => void;
  onRemovePhoto: () => void;
  onOpenSettings?: () => void;
}

/** Dish photo preview with Camera, Gallery, and Remove controls. */
export function PhotoPicker({
  photoUri,
  cameraUnavailable,
  isSavingPhoto,
  photoError,
  onPickCamera,
  onPickGallery,
  onRemovePhoto,
  onOpenSettings,
}: PhotoPickerProps) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <View style={{ marginBottom: spacing.lg }}>
      <Text
        style={[
          typography.caption,
          styles.sectionLabel,
          { color: colors.muted, marginBottom: spacing.sm },
        ]}
      >
        PHOTO
      </Text>

      {photoUri ? (
        <View style={[styles.previewWrapper, { marginBottom: spacing.md }]}>
          <Image
            source={{ uri: photoUri }}
            style={[
              styles.previewImage,
              { borderRadius: radius.lg, backgroundColor: colors.surfaceSubtle },
            ]}
            resizeMode="cover"
          />
          <Pressable
            onPress={onRemovePhoto}
            accessibilityRole="button"
            accessibilityLabel="Remove dish photo"
            style={[
              styles.removeBadge,
              { backgroundColor: colors.danger, borderRadius: radius.pill },
            ]}
          >
            <Icon name="x" size={18} color={colors.onPrimary} />
          </Pressable>
        </View>
      ) : (
        <View
          style={[
            styles.emptyPreview,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: radius.lg,
              marginBottom: spacing.md,
            },
          ]}
        >
          <Icon name="image" size={28} color={colors.muted} />
          <Text style={[typography.caption, { color: colors.muted, marginTop: spacing.xs }]}>
            No dish photo attached yet
          </Text>
        </View>
      )}

      <View style={styles.actionsRow}>
        <Button
          label="Camera"
          variant="outline"
          icon="camera"
          disabled={cameraUnavailable || isSavingPhoto}
          onPress={onPickCamera}
          style={styles.actionButton}
        />
        <View style={{ width: spacing.md }} />
        <Button
          label="Gallery"
          variant="outline"
          icon="image"
          disabled={isSavingPhoto}
          onPress={onPickGallery}
          style={styles.actionButton}
        />
      </View>

      {cameraUnavailable ? (
        <Text style={[typography.caption, { color: colors.muted, marginTop: spacing.xs }]}>
          No camera available
        </Text>
      ) : null}

      {photoError ? (
        <View style={[styles.errorContainer, { marginTop: spacing.sm }]}>
          <View style={styles.errorRow}>
            <Icon name="alert-circle" size={14} color={colors.danger} />
            <Text
              style={[
                typography.caption,
                { color: colors.danger, marginLeft: spacing.xs, flex: 1 },
              ]}
            >
              {photoError}
            </Text>
          </View>
          {onOpenSettings && photoError.includes('Settings') ? (
            <Button
              label="Open settings"
              variant="ghost"
              onPress={onOpenSettings}
              style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    fontWeight: '600',
    letterSpacing: 0.6,
  },
  previewWrapper: {
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    aspectRatio: 16 / 10,
  },
  removeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyPreview: {
    height: 140,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
  },
  actionButton: {
    flex: 1,
  },
  errorContainer: {
    flexDirection: 'column',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
