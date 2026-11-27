import * as SecureStore from 'expo-secure-store';

const THEME_KEY = 'little_lemon_theme';
const VALID = ['system', 'light', 'dark'];

export async function getThemePreference() {
  const value = await SecureStore.getItemAsync(THEME_KEY);
  return VALID.includes(value) ? value : 'system';
}

export async function saveThemePreference(preference) {
  await SecureStore.setItemAsync(THEME_KEY, preference);
}
