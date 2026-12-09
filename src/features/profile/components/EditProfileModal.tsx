import React from 'react';
import { Controller } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../../shared/theme/useTheme';
import { Button, Card, Icon, TextField, UserAvatar } from '../../../shared/ui';
import { useEditProfileForm } from '../hooks/useEditProfileForm';

interface EditProfileModalProps {
  visible: boolean;
  onClose: () => void;
}

/** Modal form allowing the signed-in user to edit profile photo, name, and email. */
export function EditProfileModal({ visible, onClose }: EditProfileModalProps) {
  const { colors, radius, spacing, typography } = useTheme();
  const {
    control,
    errors,
    hasCustomProfile,
    previewAvatarUri,
    previewInitials,
    photoError,
    isSaving,
    cameraBlockedVisible,
    setCameraBlockedVisible,
    pickAvatarFromCamera,
    pickAvatarFromGallery,
    removePendingAvatar,
    openAppSettings,
    onSubmit,
    resetToDefault,
  } = useEditProfileForm({
    visible,
    onSaved: onClose,
  });

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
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
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Cancel editing profile"
              style={styles.closeBtn}
            >
              <Icon name="x" size={22} color={colors.text} />
            </Pressable>
            <Text style={[typography.heading, { color: colors.text, flex: 1 }]}>
              Edit profile
            </Text>
            <Pressable
              onPress={() => {
                void onSubmit();
              }}
              disabled={isSaving}
              accessibilityRole="button"
              accessibilityLabel="Save profile changes"
              style={styles.headerSave}
            >
              <Text style={[typography.heading, { color: colors.primary }]}>Save</Text>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={{ padding: spacing.lg }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={[styles.avatarSection, { marginBottom: spacing.lg }]}>
              <UserAvatar
                uri={previewAvatarUri}
                initials={previewInitials}
                size={88}
              />
              <View style={[styles.avatarActions, { marginTop: spacing.md }]}>
                <Button
                  label="Camera"
                  variant="outline"
                  icon="camera"
                  onPress={() => {
                    void pickAvatarFromCamera();
                  }}
                  style={styles.avatarBtn}
                />
                <View style={{ width: spacing.sm }} />
                <Button
                  label="Gallery"
                  variant="outline"
                  icon="image"
                  onPress={() => {
                    void pickAvatarFromGallery();
                  }}
                  style={styles.avatarBtn}
                />
              </View>
              {previewAvatarUri ? (
                <Button
                  label="Remove photo"
                  variant="ghost"
                  icon="trash-2"
                  onPress={removePendingAvatar}
                  style={{ marginTop: spacing.xs }}
                />
              ) : null}
              {photoError ? (
                <View style={[styles.errorRow, { marginTop: spacing.xs }]}>
                  <Icon name="alert-circle" size={14} color={colors.danger} />
                  <Text style={[typography.caption, { color: colors.danger, marginLeft: spacing.xs }]}>
                    {photoError}
                  </Text>
                </View>
              ) : null}
            </View>

            <Controller
              control={control}
              name="firstName"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextField
                  testID="edit-first-name"
                  label="First name"
                  placeholder="Enter first name"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.firstName?.message}
                  returnKeyType="next"
                />
              )}
            />

            <Controller
              control={control}
              name="lastName"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextField
                  testID="edit-last-name"
                  label="Last name"
                  placeholder="Enter last name"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.lastName?.message}
                  returnKeyType="next"
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextField
                  testID="edit-email"
                  label="Email"
                  placeholder="Enter email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    void onSubmit();
                  }}
                />
              )}
            />

            <Button
              testID="edit-profile-save"
              label="Save changes"
              loading={isSaving}
              onPress={() => {
                void onSubmit();
              }}
              style={{ marginTop: spacing.sm }}
            />

            {hasCustomProfile ? (
              <Button
                label="Reset to account default"
                variant="ghost"
                onPress={resetToDefault}
                style={{ marginTop: spacing.sm }}
              />
            ) : null}
          </ScrollView>
        </KeyboardAvoidingView>

        <Modal
          visible={cameraBlockedVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setCameraBlockedVisible(false)}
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
                Allow camera access in Settings to take a profile photo, or pick one from your gallery.
              </Text>
              <Button label="Open settings" onPress={openAppSettings} />
              <View style={{ height: spacing.sm }} />
              <Button
                label="Use gallery instead"
                variant="outline"
                onPress={() => {
                  void pickAvatarFromGallery();
                }}
              />
              <View style={{ height: spacing.xs }} />
              <Button
                label="Not now"
                variant="ghost"
                onPress={() => setCameraBlockedVisible(false)}
              />
            </Card>
          </View>
        </Modal>
      </SafeAreaView>
    </Modal>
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
  closeBtn: {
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
  avatarSection: {
    alignItems: 'center',
  },
  avatarActions: {
    flexDirection: 'row',
    width: '100%',
  },
  avatarBtn: {
    flex: 1,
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
