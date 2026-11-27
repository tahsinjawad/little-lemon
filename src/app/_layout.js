import { useEffect, useRef, useState } from 'react';
import { View, Image, StyleSheet, Dimensions, Animated } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { palette } from '../theme/colors';
import { fonts } from '../theme/typography';

SplashScreen.preventAutoHideAsync();

// Only affects the native splash in real builds, not Expo Go.
SplashScreen.setOptions({
  duration: 1000,
  fade: true,
});

const SPLASH_TIME = 2000;
const FADE_TIME = 600;

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </ThemeProvider>
  );
}

function RootNavigator() {
  const { isLoading, isLoggedIn } = useAuth();
  const { colors, isLoaded: themeLoaded } = useTheme();

  const [fontsLoaded, fontError] = useFonts({
    [fonts.heading]: require('../../assets/fonts/MarkaziText-Medium.ttf'),
    [fonts.headingRegular]: require('../../assets/fonts/MarkaziText-Regular.ttf'),
    [fonts.body]: require('../../assets/fonts/Karla-Regular.ttf'),
    [fonts.bodyMedium]: require('../../assets/fonts/Karla-Medium.ttf'),
    [fonts.bodyBold]: require('../../assets/fonts/Karla-Bold.ttf'),
    [fonts.bodyExtraBold]: require('../../assets/fonts/Karla-ExtraBold.ttf'),
  });
  const fontsReady = fontsLoaded || fontError; // continue even if a font fails to load

  const [minTimeDone, setMinTimeDone] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const opacity = useRef(new Animated.Value(1)).current;
  const { width, height } = Dimensions.get('screen');

  const appReady = !isLoading && fontsReady && themeLoaded;

  useEffect(() => {
    SplashScreen.hideAsync();
    const timer = setTimeout(() => setMinTimeDone(true), SPLASH_TIME);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (minTimeDone && appReady) {
      Animated.timing(opacity, {
        toValue: 0,
        duration: FADE_TIME,
        useNativeDriver: true,
      }).start(() => setShowSplash(false));
    }
  }, [minTimeDone, appReady, opacity]);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar style="dark" hidden={showSplash} />

      {appReady && (
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Protected guard={isLoggedIn}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>

          <Stack.Protected guard={!isLoggedIn}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
      )}

      {showSplash && (
        <Animated.View style={[styles.splash, { opacity }]}>
          <Image
            source={require('../../assets/splash-bg.png')}
            style={[styles.background, { width, height }]}
            resizeMode="cover"
          />
          <View style={styles.logoCard}>
            <Image
              source={require('../../assets/logo-vertical.png')}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel="Little Lemon"
            />
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  splash: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.green,
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  logoCard: {
    backgroundColor: palette.white,
    borderRadius: 16,
    paddingHorizontal: 28,
    paddingVertical: 24,
  },
  logo: {
    width: 120,
    height: 211,
  },
});
