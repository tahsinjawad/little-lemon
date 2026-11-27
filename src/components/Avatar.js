import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useThemedStyles } from '../context/ThemeContext';
import { typography } from '../theme/typography';

export default function Avatar({ uri, firstName = '', lastName = '', size = 48, onPress }) {
  const styles = useThemedStyles(createStyles);
  const initials = `${firstName?.trim()[0] ?? ''}${lastName?.trim()[0] ?? ''}`.toUpperCase() || '?';
  const shape = { width: size, height: size, borderRadius: size / 2 };

  // Line height scales with font size so large avatars don't clip the initials.
  const fontSize = Math.round(size * 0.4);
  const initialsSize = { fontSize, lineHeight: Math.round(fontSize * 1.25) };

  const content = uri ? (
    <Image
      source={uri}
      style={[styles.photo, shape]}
      contentFit="cover"
      transition={150}
      accessibilityLabel="Profile photo"
    />
  ) : (
    <View style={[styles.circle, shape]}>
      <Text style={[styles.initials, initialsSize]} allowFontScaling={false}>
        {initials}
      </Text>
    </View>
  );

  if (!onPress) return content;

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="Open profile"
      style={({ pressed }) => pressed && { opacity: 0.7 }}
    >
      {content}
    </Pressable>
  );
}

const createStyles = (colors) => ({
  circle: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: {
    backgroundColor: colors.surface,
  },
  initials: {
    fontFamily: typography.label.fontFamily,
    color: colors.white,
    textAlign: 'center',
    includeFontPadding: false,
  },
});
