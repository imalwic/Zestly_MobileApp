import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Controller } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { AuthStackParamList } from '../../../navigation/types';
import { useTheme } from '../../../shared/theme/useTheme';
import { BrandLogo, Button, Icon, TextField } from '../../../shared/ui';
import { useLoginForm } from '../hooks/useLoginForm';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation, route }: Props) {
  const { colors, radius, spacing, typography } = useTheme();
  const { control, errors, isSubmitting, serverError, onSubmit } = useLoginForm();
  const registeredMessage = route.params?.registeredMessage;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { padding: spacing.xl }]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <BrandLogo size={76} style={{ marginBottom: spacing.md }} />
            <Text style={[typography.title, { color: colors.text }]}>Zestly</Text>
            <Text
              style={[
                typography.body,
                { color: colors.muted, marginTop: spacing.xs, textAlign: 'center' },
              ]}
            >
              Sign in to discover recipes
            </Text>
          </View>

          {registeredMessage ? (
            <View
              style={[
                styles.banner,
                {
                  backgroundColor: colors.primarySoft,
                  borderColor: colors.primary,
                  borderRadius: radius.md,
                  padding: spacing.md,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              <Icon name="check-circle" size={18} color={colors.primary} />
              <Text
                style={[
                  typography.caption,
                  { color: colors.text, marginLeft: spacing.sm, flex: 1 },
                ]}
              >
                {registeredMessage}
              </Text>
            </View>
          ) : null}

          {serverError ? (
            <View
              style={[
                styles.banner,
                {
                  backgroundColor: colors.dangerSoft,
                  borderColor: colors.danger,
                  borderRadius: radius.md,
                  padding: spacing.md,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              <Icon name="alert-circle" size={18} color={colors.danger} />
              <Text
                style={[
                  typography.caption,
                  { color: colors.danger, marginLeft: spacing.sm, flex: 1 },
                ]}
              >
                {serverError}
              </Text>
            </View>
          ) : null}

          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                testID="login-username"
                label="Username"
                placeholder="emilys"
                autoCapitalize="none"
                autoCorrect={false}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.username?.message}
                returnKeyType="next"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                testID="login-password"
                label="Password"
                placeholder="Enter password"
                isPassword
                autoCapitalize="none"
                autoCorrect={false}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.password?.message}
                returnKeyType="done"
                onSubmitEditing={() => {
                  void onSubmit();
                }}
              />
            )}
          />

          <Button
            testID="login-submit"
            label="Log in"
            loading={isSubmitting}
            onPress={onSubmit}
            style={{ marginTop: spacing.sm }}
          />

          <Pressable
            onPress={() => navigation.navigate('Register')}
            accessibilityRole="button"
            accessibilityLabel="Create an account"
            style={[styles.linkRow, { marginTop: spacing.lg }]}
          >
            <Text style={[typography.body, { color: colors.primary, fontWeight: '600' }]}>
              New here? Create an account
            </Text>
          </Pressable>

          <Text
            style={[
              typography.caption,
              styles.demoHint,
              { color: colors.muted, marginTop: spacing.sm },
            ]}
          >
            Demo user: emilys / emilyspass
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  linkRow: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoHint: {
    textAlign: 'center',
  },
});
