import { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import BrandHeader from '../../components/BrandHeader';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { useThemedStyles } from '../../context/ThemeContext';
import { useFormValidation } from '../../hooks/useFormValidation';
import { validateLogin } from '../../utils/validation';
import { typography } from '../../theme/typography';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const styles = useThemedStyles(createStyles);

  const form = useFormValidation({ email: '', password: '' }, validateLogin);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin() {
    setFormError('');
    form.touchAll();
    if (!form.isValid) return;

    setIsSubmitting(true);
    try {
      await login(form.values);
    } catch (error) {
      setFormError(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <BrandHeader title="Welcome back" subtitle="Log in to order your favourite dishes." />

        <View style={styles.form}>
          <TextField
            label="Email address"
            placeholder="you@example.com"
            value={form.values.email}
            onChangeText={(text) => {
              form.setField('email', text);
              setFormError('');
            }}
            onBlur={() => form.touchField('email')}
            error={form.errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <TextField
            label="Password"
            placeholder="Your password"
            value={form.values.password}
            onChangeText={(text) => {
              form.setField('password', text);
              setFormError('');
            }}
            onBlur={() => form.touchField('password')}
            error={form.errors.password}
            isPassword
            autoCapitalize="none"
            autoComplete="password"
            onSubmitEditing={handleLogin}
          />

          {formError ? <Text style={styles.formError}>{formError}</Text> : null}

          <Button title="Log in" onPress={handleLogin} loading={isSubmitting} style={styles.button} />

          <Text style={styles.divider}>Don't have an account?</Text>

          <Button title="Sign up" variant="secondary" onPress={() => router.push('/signup')} />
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
  formError: {
    ...typography.caption,
    color: colors.error,
    textAlign: 'center',
    marginBottom: 12,
  },
  button: {
    marginTop: 8,
  },
  divider: {
    ...typography.label,
    color: colors.textMuted,
    textAlign: 'center',
    marginVertical: 20,
  },
});
