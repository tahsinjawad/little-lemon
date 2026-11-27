import { View, Text, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemedStyles } from '../context/ThemeContext';
import { palette } from '../theme/colors';
import { typography } from '../theme/typography';

export default function BrandHeader({ title, subtitle, onBack, rightAction, right }) {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(createStyles);

  return (
    <View>
      <View style={[styles.logoBar, { paddingTop: insets.top + 12 }]}>
        <View style={styles.side}>
          {onBack ? (
            <IconButton icon="arrow-back" label="Go back" onPress={onBack} />
          ) : null}
        </View>

        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Little Lemon"
        />

        <View style={[styles.side, styles.sideRight]}>
          {right}
          {rightAction ? (
            <IconButton
              icon={rightAction.icon}
              label={rightAction.label}
              onPress={rightAction.onPress}
            />
          ) : null}
        </View>
      </View>

      {title || subtitle ? (
        <View style={styles.hero}>
          {title ? <Text style={styles.title}>{title}</Text> : null}
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      ) : null}
    </View>
  );
}

function IconButton({ icon, label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => pressed && { opacity: 0.6 }}
    >
      <Ionicons name={icon} size={26} color={palette.green} />
    </Pressable>
  );
}

const createStyles = (colors) => ({
  // The logo has green lettering, so this bar stays light in both themes.
  logoBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.logoBar,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  side: {
    width: 48,
  },
  sideRight: {
    alignItems: 'flex-end',
  },
  logo: {
    flex: 1,
    height: 54,
  },
  hero: {
    backgroundColor: colors.hero,
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  title: {
    ...typography.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.heroTitle,
  },
  subtitle: {
    ...typography.body,
    color: colors.heroText,
    marginTop: 10,
  },
});
