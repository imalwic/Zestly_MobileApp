import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { useTheme } from '../../../shared/theme/useTheme';
import { Button, Card, Icon, UserAvatar } from '../../../shared/ui';
import { useAuthSession } from '../../auth/hooks/useAuthSession';
import { selectFavouritesCount } from '../../favourites/selectors';
import { EditProfileModal } from '../components/EditProfileModal';
import { toggleThemeMode } from '../settingsSlice';

export function ProfileScreen() {
  const { colors, isDark, spacing, typography } = useTheme();
  const dispatch = useAppDispatch();
  const { user, logout } = useAuthSession();
  const [editVisible, setEditVisible] = useState(false);

  const savedCount = useAppSelector(selectFavouritesCount);
  const notesCount = useAppSelector(
    (state) =>
      Object.values(state.notes.byMealId).filter(
        (n) => n.text.trim().length > 0 || Boolean(n.photoPath),
      ).length,
  );

  const fullName = user ? `${user.firstName} ${user.lastName}` : 'Zestly User';
  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : 'Z';

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <Text style={[typography.title, { color: colors.text, marginBottom: spacing.xl }]}>
          Profile
        </Text>

        <View style={[styles.profileHeader, { marginBottom: spacing.xl }]}>
          <View style={{ marginBottom: spacing.md }}>
            <UserAvatar uri={user?.avatarUri} initials={initials} size={76} />
          </View>
          <Text style={[typography.heading, { color: colors.text }]}>{fullName}</Text>
          {user?.email ? (
            <Text style={[typography.caption, { color: colors.muted, marginTop: 2 }]}>
              {user.email}
            </Text>
          ) : null}

          <Button
            testID="edit-profile-button"
            label="Edit profile"
            variant="outline"
            icon="edit-2"
            onPress={() => setEditVisible(true)}
            style={{ marginTop: spacing.md, paddingHorizontal: spacing.xl }}
          />
        </View>

        <Card style={{ marginBottom: spacing.lg }}>
          <View style={[styles.row, { borderBottomColor: colors.border, borderBottomWidth: 1 }]}>
            <View style={styles.rowLeft}>
              <Icon name="moon" size={18} color={colors.text} />
              <Text style={[typography.body, { color: colors.text, marginLeft: spacing.md }]}>
                Dark mode
              </Text>
            </View>
            <Switch
              testID="dark-mode-toggle"
              value={isDark}
              onValueChange={() => {
                dispatch(toggleThemeMode());
              }}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.surface}
              accessibilityLabel="Toggle dark mode"
            />
          </View>

          <View style={[styles.row, { borderBottomColor: colors.border, borderBottomWidth: 1 }]}>
            <Text style={[typography.body, { color: colors.text }]}>Saved recipes</Text>
            <Text style={[typography.heading, { color: colors.primary }]}>{savedCount}</Text>
          </View>

          <View style={styles.row}>
            <Text style={[typography.body, { color: colors.text }]}>Notes &amp; photos</Text>
            <Text style={[typography.heading, { color: colors.primary }]}>{notesCount}</Text>
          </View>
        </Card>

        <Button
          label="Log out"
          variant="outline"
          icon="log-out"
          onPress={logout}
        />
      </ScrollView>

      <EditProfileModal
        visible={editVisible}
        onClose={() => setEditVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 52,
    paddingVertical: 8,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
