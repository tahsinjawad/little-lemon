import { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import BrandHeader from '../../components/BrandHeader';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import PasswordChecklist from '../../components/PasswordChecklist';
import { useAuth } from '../../context/AuthContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { useFormValidation } from '../../hooks/useFormValidation';
import { validateSignup } from '../../utils/validation';
import { typography } from '../../theme/typography';

const INITIAL_VALUES = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export default function SignupScreen() {
  const router = useRouter();
  const { signUp } = useAuth();
  const styles = useThemedStyles(createStyles);

  const form = useFormValidation(INITIAL_VALUES, validateSignup);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function fieldProps(name) {
    return {
      value: form.values[name],
      onChangeText: (text) => form.setField(name, text),
      onBlur: () => form.touchField(name),
      error: form.errors[name],
    };
  }

  async function handleSignup() {
    setSubmitError('');
    form.touchAll();
    if (!form.isValid) return;

    setIsSubmitting(true);
    try {
      const { firstName, lastName, email, password } = form.values;
      await signUp({ firstName, lastName, email, password });
    } catch (error) {
      setSubmitError(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <BrandHeader
          title="Create account"
          subtitle="Join our neighbourhood bistro in a minute."
          onBack={() => router.back()}
        />

        <View style={styles.form}>
          <View style={styles.row}>
            <TextField
              style={styles.half}
              label="First name"
              placeholder="e.g. Alex"
              autoComplete="given-name"
              {...fieldProps('firstName')}
            />
            <TextField
              style={styles.half}
              label="Last name"
              placeholder="e.g. Smith"
              autoComplete="family-name"
              {...fieldProps('lastName')}
            />
          </View>

          <TextField
            label="Email address"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            {...fieldProps('email')}
          />

          <TextField
            label="Password"
            placeholder="Create a password"
            isPassword
            autoCapitalize="none"
            autoComplete="new-password"
            {...fieldProps('password')}
          />

          <PasswordChecklist password={form.values.password} />

          <TextField
            label="Confirm password"
            placeholder="Re-enter your password"
            isPassword
            autoCapitalize="none"
            autoComplete="new-password"
            onSubmitEditing={handleSignup}
            {...fieldProps('confirmPassword')}
          />

          {submitError ? <Text style={styles.submitError}>{submitError}</Text> : null}

          <Button title="Sign up" onPress={handleSignup} loading={isSubmitting} style={styles.button} />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Pressable onPress={() => router.back()} hitSlop={10}>
              <Text style={styles.link}>Log in</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const createStyles = (colors) => ({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flexGrow: 1,
  },
  form: {
    padding: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
  },
  submitError: {
    ...typography.caption,
    color: colors.error,
    textAlign: 'center',
    marginBottom: 12,
  },
  button: {
    marginTop: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    ...typography.label,
    color: colors.textMuted,
  },
  link: {
    ...typography.button,
    fontSize: 16,
    color: colors.link,
    textDecorationLine: 'underline',
  },
});
