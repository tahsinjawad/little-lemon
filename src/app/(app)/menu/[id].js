import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSQLiteContext } from 'expo-sqlite';
import Button from '../../../components/Button';
import { useTheme, useThemedStyles } from '../../../context/ThemeContext';
import { getMenuItemById } from '../../../database/menuDatabase';
import { getMenuImageUrl } from '../../../api/menuApi';
import { palette } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

const IMAGE_HEIGHT_RATIO = 0.38;

export default function MenuItemDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const db = useSQLiteContext();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    getMenuItemById(db, id)
      .then((row) => {
        if (!isCancelled) setItem(row);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });
    return () => {
      isCancelled = true;
    };
  }, [db, id]);

  const imageHeight = height * IMAGE_HEIGHT_RATIO;

  const backButton = (
    <Pressable
      onPress={() => router.back()}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Go back"
      style={({ pressed }) => [
        styles.backButton,
        { top: insets.top + 8 },
        pressed && { opacity: 0.7 },
      ]}
    >
      <Ionicons name="arrow-back" size={24} color={palette.darkGray} />
    </Pressable>
  );

  if (isLoading) {
    return (
      <View style={[styles.screen, styles.center]}>
        <ActivityIndicator size="large" color={colors.link} />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={[styles.screen, styles.center]}>
        <Text style={styles.description}>This dish could not be found.</Text>
        <Button title="Back to menu" onPress={() => router.back()} style={styles.notFoundButton} />
      </View>
    );
  }

  const category = item.category
    ? item.category.charAt(0).toUpperCase() + item.category.slice(1)
    : null;

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        {imageFailed ? (
          <View style={[styles.image, styles.placeholder, { height: imageHeight }]}>
            <Ionicons name="image-outline" size={56} color={colors.textMuted} />
            <Text style={styles.placeholderText}>Image not available</Text>
          </View>
        ) : (
          <Image
            source={getMenuImageUrl(item.image)}
            style={[styles.image, { height: imageHeight }]}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={200}
            accessibilityLabel={item.name}
            onError={() => setImageFailed(true)}
          />
        )}

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>${Number(item.price).toFixed(2)}</Text>
          </View>

          {category ? (
            <View style={styles.categoryChip}>
              <Text style={styles.categoryText}>{category}</Text>
            </View>
          ) : null}

          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </ScrollView>

      {backButton}
    </View>
  );
}

const createStyles = (colors) => ({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  image: {
    width: '100%',
    backgroundColor: colors.surface,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  placeholderText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  backButton: {
    position: 'absolute',
    left: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(237, 239, 238, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
  },
  name: {
    ...typography.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.text,
    flex: 1,
  },
  price: {
    ...typography.headline,
    fontSize: 32,
    lineHeight: 44,
    color: colors.link,
  },
  categoryChip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginTop: 12,
  },
  categoryText: {
    ...typography.caption,
    color: colors.link,
  },
  sectionLabel: {
    ...typography.label,
    color: colors.textMuted,
    marginTop: 24,
    marginBottom: 8,
  },
  description: {
    ...typography.body,
    color: colors.text,
  },
  notFoundButton: {
    marginTop: 16,
    alignSelf: 'stretch',
  },
});
