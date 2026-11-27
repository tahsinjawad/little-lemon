import { ScrollView, Pressable, Text } from 'react-native';
import { useThemedStyles } from '../../context/ThemeContext';
import { typography } from '../../theme/typography';

export const MENU_CATEGORIES = ['starters', 'mains', 'desserts', 'drinks'];

export default function CategoryFilters({ selected, onToggle }) {
  const styles = useThemedStyles(createStyles);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {MENU_CATEGORIES.map((category) => {
        const isSelected = selected.includes(category);
        return (
          <Pressable
            key={category}
            onPress={() => onToggle(category)}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            style={({ pressed }) => [
              styles.chip,
              isSelected && styles.chipSelected,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const createStyles = (colors) => ({
  container: {
    gap: 12,
    paddingHorizontal: 20,
  },
  chip: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  chipSelected: {
    backgroundColor: colors.primary,
  },
  chipText: {
    ...typography.sectionCategory,
    color: colors.link,
  },
  chipTextSelected: {
    color: colors.white,
  },
});
