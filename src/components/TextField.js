import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, useThemedStyles } from '../context/ThemeContext';
import { typography } from '../theme/typography';

export default function TextField({
  label,
  error,
  isPassword = false,
  locked = false,
  style,
  onFocus,
  onBlur,
  ...inputProps
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const [isFocused, setIsFocused] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  return (
    <View style={[styles.container, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View
        style={[
          styles.inputWrapper,
          isFocused && styles.inputFocused,
          error && styles.inputError,
          locked && styles.inputLocked,
        ]}
      >
        <TextInput
          style={[styles.input, locked && styles.textLocked]}
          editable={!locked}
          accessibilityState={{ disabled: locked }}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.link}
          secureTextEntry={isPassword && isHidden}
          autoCorrect={false}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...inputProps}
        />

        {isPassword ? (
          <Pressable
            onPress={() => setIsHidden(!isHidden)}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={isHidden ? 'Show password' : 'Hide password'}
          >
            <Ionicons
              name={isHidden ? 'eye-outline' : 'eye-off-outline'}
              size={22}
              color={colors.textMuted}
            />
          </Pressable>
        ) : null}

        {locked ? (
          <Ionicons
            name="lock-closed-outline"
            size={20}
            color={colors.textMuted}
            accessibilityLabel="Cannot be changed"
          />
        ) : null}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const createStyles = (colors) => ({
  container: {
    marginBottom: 16,
  },
  label: {
    ...typography.label,
    color: colors.text,
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.surface,
    borderRadius: 8,
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
  },
  inputFocused: {
    borderColor: colors.link,
  },
  inputError: {
    borderColor: colors.error,
  },
  input: {
    ...typography.body,
    flex: 1,
    height: 50,
    lineHeight: undefined, // lets TextInput center its text vertically
    color: colors.text,
  },
  inputLocked: {
    opacity: 0.7,
  },
  textLocked: {
    color: colors.textMuted,
  },
  error: {
    ...typography.caption,
    color: colors.error,
    marginTop: 4,
  },
});
