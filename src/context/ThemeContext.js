import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import { lightColors, darkColors } from '../theme/colors';
import { getThemePreference, saveThemePreference } from '../storage/themeStorage';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState('system');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    getThemePreference()
      .then(setPreferenceState)
      .finally(() => setIsLoaded(true));
  }, []);

  async function setPreference(newPreference) {
    setPreferenceState(newPreference);
    await saveThemePreference(newPreference);
  }

  const scheme = preference === 'system' ? systemScheme ?? 'light' : preference;
  const colors = scheme === 'dark' ? darkColors : lightColors;

  const value = {
    preference,
    setPreference,
    scheme,
    systemScheme: systemScheme ?? 'light',
    isDark: scheme === 'dark',
    colors,
    isLoaded,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}

// Define createStyles outside the component so the memoized StyleSheet is reused.
export function useThemedStyles(createStyles) {
  const { colors } = useTheme();
  return useMemo(() => StyleSheet.create(createStyles(colors)), [colors, createStyles]);
}
