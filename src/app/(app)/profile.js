import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import BrandHeader from '../../components/BrandHeader';
import Avatar from '../../components/Avatar';
import Button from '../../components/Button';
import TextField from '../../components/TextField';
import Checkbox from '../../components/Checkbox';
import { useAuth, DEFAULT_PROFILE } from '../../context/AuthContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useFormValidation } from '../../hooks/useFormValidation';
import { validateProfile } from '../../utils/validation';
import {
  saveProfileImage,
  deleteProfileImage,
  isSavedProfileImage,
} from '../../storage/profileImage';
import { typography } from '../../theme/typography';

const THEME_OPTIONS = [
  { value: 'system', label: 'System', icon: 'phone-portrait-outline' },
  { value: 'light', label: 'Light', icon: 'sunny-outline' },
  { value: 'dark', label: 'Dark', icon: 'moon-outline' },
];

const NOTIFICATION_OPTIONS = [
  { key: 'orderStatus', label: 'Order status', description: 'Updates about your orders' },
  { key: 'specialOffers', label: 'Special offers', description: 'Discounts and daily specials' },
  { key: 'newsletter', label: 'Newsletter', description: 'News from Little Lemon' },
];

function profileToForm(user) {
  return {
    avatarUri: user?.avatarUri ?? null,
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    phone: user?.phone ?? '',
    notifications: { ...DEFAULT_PROFILE.notifications, ...user?.notifications },
  };
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, updateProfile, logout } = useAuth();
  const { preference, setPreference, systemScheme, colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const form = useFormValidation(profileToForm(user), validateProfile);
  const [isSaving, setIsSaving] = useState(false);
  const { values } = form;

  async function pickPhoto() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      form.setField('avatarUri', result.assets[0].uri);
    }
  }

  function removePhoto() {
    form.setField('avatarUri', null);
  }

  function setNotification(key, checked) {
    form.setField('notifications', { ...values.notifications, [key]: checked });
  }

  async function handleSave() {
    form.touchAll();
    if (!form.isValid) return;

    setIsSaving(true);
    try {
      const oldAvatarUri = user?.avatarUri ?? null;
      let avatarUri = values.avatarUri;

      if (avatarUri && !isSavedProfileImage(avatarUri)) {
        avatarUri = await saveProfileImage(avatarUri);
      }

      const savedUser = await updateProfile({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        phone: values.phone.trim(),
        avatarUri,
        notifications: values.notifications,
      });

      if (oldAvatarUri && oldAvatarUri !== avatarUri) {
        deleteProfileImage(oldAvatarUri);
      }

      form.reset(profileToForm(savedUser));
      Alert.alert('Saved', 'Your profile has been updated.');
    } catch (error) {
      Alert.alert('Could not save', error.message);
    } finally {
      setIsSaving(false);
    }
  }

  function handleDiscard() {
    form.reset();
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <BrandHeader title="Profile" onBack={() => router.back()} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal information</Text>

          <View style={styles.photoRow}>
            <Avatar
              uri={values.avatarUri}
              firstName={values.firstName}
              lastName={values.lastName}
              size={88}
            />
            <View style={styles.photoButtons}>
              <Button title={values.avatarUri ? 'Change' : 'Upload'} onPress={pickPhoto} />
              <Button
                title="Remove"
                variant="secondary"
                onPress={removePhoto}
                disabled={!values.avatarUri}
              />
            </View>
          </View>

          <TextField
            label="First name"
            value={values.firstName}
            onChangeText={(text) => form.setField('firstName', text)}
            onBlur={() => form.touchField('firstName')}
            error={form.errors.firstName}
            autoComplete="given-name"
          />
          <TextField
            label="Last name"
            value={values.lastName}
            onChangeText={(text) => form.setField('lastName', text)}
            onBlur={() => form.touchField('lastName')}
            error={form.errors.lastName}
            autoComplete="family-name"
          />
          <TextField label="Email address" value={user?.email ?? ''} locked />
          <TextField
            label="Phone number (optional)"
            placeholder="e.g. 0412 345 678"
            value={values.phone}
            onChangeText={(text) => form.setField('phone', text)}
            onBlur={() => form.touchField('phone')}
            error={form.errors.phone}
            keyboardType="phone-pad"
            autoComplete="tel"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Email notifications</Text>
          {NOTIFICATION_OPTIONS.map((option) => (
            <Checkbox
              key={option.key}
              label={option.label}
              description={option.description}
              checked={values.notifications[option.key]}
              onChange={(checked) => setNotification(option.key, checked)}
            />
          ))}
        </View>

        <View style={[styles.section, styles.actions]}>
          <Button
            title="Discard changes"
            variant="secondary"
            onPress={handleDiscard}
            disabled={!form.isDirty || isSaving}
            style={styles.actionButton}
          />
          <Button
            title="Save changes"
            onPress={handleSave}
            loading={isSaving}
            disabled={!form.isDirty}
            style={styles.actionButton}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>

          <View style={styles.card} accessibilityRole="radiogroup">
            {THEME_OPTIONS.map((option, index) => {
              const isSelected = preference === option.value;
              const description =
                option.value === 'system'
                  ? `Follows your phone (currently ${systemScheme === 'dark' ? 'dark' : 'light'})`
                  : null;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => setPreference(option.value)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: isSelected }}
                  style={({ pressed }) => [
                    styles.option,
                    index > 0 && styles.optionDivider,
                    pressed && styles.pressed,
                  ]}
                >
                  <Ionicons name={option.icon} size={22} color={colors.text} />
                  <View style={styles.optionText}>
                    <Text style={styles.optionLabel}>{option.label}</Text>
                    {description ? (
                      <Text style={styles.optionDescription}>{description}</Text>
                    ) : null}
                  </View>
                  <Ionicons
                    name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                    size={22}
                    color={isSelected ? colors.link : colors.textMuted}
                  />
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Button title="Log out" variant="secondary" onPress={logout} />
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
    paddingBottom: 48,
  },
  section: {
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  sectionTitle: {
    ...typography.headline,
    color: colors.text,
    marginBottom: 16,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 24,
  },
  photoButtons: {
    flex: 1,
    gap: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingHorizontal: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  optionDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  optionText: {
    flex: 1,
  },
  optionLabel: {
    ...typography.label,
    fontSize: 18,
    color: colors.text,
  },
  optionDescription: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
});
