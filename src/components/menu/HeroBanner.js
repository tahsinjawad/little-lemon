import { memo, useState } from 'react';
import { View, Text, Pressable, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import HeroCarousel from './HeroCarousel';
import { palette } from '../../theme/colors';
import { typography } from '../../theme/typography';

// Shared by the search button and search bar to avoid a layout jump when toggling.
const SEARCH_HEIGHT = 54;

function HeroBanner({ query, onQueryChange, carouselItems }) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const [isSearchOpen, setIsSearchOpen] = useState(query.length > 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Little Lemon</Text>

      <View style={styles.row}>
        <View style={styles.textColumn}>
          <Text style={styles.city}>Sydney 🇦🇺</Text>
          <Text style={styles.description}>
            We are a family owned Mediterranean restaurant, focused on traditional recipes
            served with a modern twist.
          </Text>
        </View>

        <View style={styles.carousel}>
          <HeroCarousel items={carouselItems} width={147} height={152} />
        </View>
      </View>

      {isSearchOpen ? (
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={palette.darkGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search dishes"
            placeholderTextColor="#6B6B6B"
            value={query}
            onChangeText={onQueryChange}
            autoFocus
            autoCorrect={false}
            returnKeyType="search"
            accessibilityLabel="Search dishes"
          />
          <Pressable
            onPress={() => {
              onQueryChange('');
              setIsSearchOpen(false);
            }}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Close search"
          >
            <Ionicons name="close" size={22} color={palette.darkGray} />
          </Pressable>
        </View>
      ) : (
        <Pressable
          onPress={() => setIsSearchOpen(true)}
          style={({ pressed }) => [styles.searchButton, pressed && { opacity: 0.7 }]}
          accessibilityRole="button"
          accessibilityLabel="Search dishes"
        >
          <Ionicons name="search" size={28} color={palette.darkGray} />
        </Pressable>
      )}
    </View>
  );
}

export default memo(HeroBanner);

const createStyles = (colors) => ({
  container: {
    backgroundColor: colors.hero,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    ...typography.displayTitle,
    color: colors.heroTitle,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  textColumn: {
    flex: 1,
  },
  city: {
    ...typography.subTitle,
    color: colors.heroText,
    marginBottom: 16,
  },
  description: {
    ...typography.leadText,
    color: colors.heroLead,
  },
  carousel: {
    marginTop: 16,
  },
  searchButton: {
    width: SEARCH_HEIGHT,
    height: SEARCH_HEIGHT,
    borderRadius: SEARCH_HEIGHT / 2,
    backgroundColor: colors.searchButton,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  searchBar: {
    height: SEARCH_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: palette.lightGray,
    borderRadius: 10,
    paddingHorizontal: 14,
    marginTop: 20,
  },
  searchInput: {
    ...typography.body,
    flex: 1,
    height: SEARCH_HEIGHT,
    lineHeight: undefined, // lets TextInput center its text vertically
    color: palette.darkGray,
  },
});
