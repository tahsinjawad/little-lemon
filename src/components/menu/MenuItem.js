import { memo, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { getMenuImageUrl } from '../../api/menuApi';
import { typography } from '../../theme/typography';

function MenuItem({ item, onPress }) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      onPress={() => onPress?.(item)}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, $${Number(item.price).toFixed(2)}. Open details`}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={styles.text}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price}>${Number(item.price).toFixed(2)}</Text>
      </View>

      {imageFailed ? (
        <View style={[styles.image, styles.placeholder]} accessibilityLabel="Image not available">
          <Ionicons name="image-outline" size={32} color={colors.textMuted} />
        </View>
      ) : (
        <Image
          source={getMenuImageUrl(item.image)}
          style={styles.image}
          contentFit="cover"
          cachePolicy="memory-disk"
          transition={200}
          accessibilityLabel={item.name}
          onError={() => setImageFailed(true)}
        />
      )}
    </Pressable>
  );
}

export default memo(MenuItem);

const createStyles = (colors) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  pressed: {
    backgroundColor: colors.surface,
  },
  text: {
    flex: 1,
  },
  name: {
    ...typography.cardTitle,
    color: colors.textStrong,
  },
  description: {
    ...typography.paragraph,
    color: colors.accentText,
    marginTop: 8,
  },
  price: {
    ...typography.highlight,
    color: colors.accentText,
    marginTop: 10,
  },
  image: {
    width: 83,
    height: 83,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
