import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { useTheme } from '../theme/useTheme';
import { Icon } from './Icon';

interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
}

/** Form input with label, password visibility toggle, and accessible error display. */
export function TextField({
  label,
  error,
  isPassword = false,
  style,
  ...rest
}: TextFieldProps) {
  const { colors, radius, spacing, typography } = useTheme();
  const [hidden, setHidden] = useState(isPassword);

  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text
        style={[
          typography.caption,
          styles.label,
          { color: colors.muted, marginBottom: spacing.xs },
        ]}
      >
        {label.toUpperCase()}
      </Text>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border,
            borderRadius: radius.md,
            paddingLeft: spacing.md,
            paddingRight: isPassword ? spacing.xs : spacing.md,
          },
        ]}
      >
        <TextInput
          placeholderTextColor={colors.muted}
          secureTextEntry={isPassword ? hidden : false}
          style={[
            typography.body,
            styles.input,
            { color: colors.text },
            style,
          ]}
          {...rest}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setHidden((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            hitSlop={8}
            style={styles.eyeButton}
          >
            <Icon name={hidden ? 'eye' : 'eye-off'} size={18} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <View style={[styles.errorRow, { marginTop: spacing.xs }]}>
          <Icon name="alert-circle" size={14} color={colors.danger} />
          <Text
            style={[
              typography.caption,
              { color: colors.danger, marginLeft: spacing.xs, flex: 1 },
            ]}
          >
            {error}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontWeight: '600',
    letterSpacing: 0.6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    minHeight: 48,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
  },
  eyeButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
