import { useCallback, useMemo } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import BrandHeader from '../../components/BrandHeader';
import Avatar from '../../components/Avatar';
import Button from '../../components/Button';
import HeroBanner from '../../components/menu/HeroBanner';
import CategoryFilters from '../../components/menu/CategoryFilters';
import MenuItem from '../../components/menu/MenuItem';
import { useAuth } from '../../context/AuthContext';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { useMenu } from '../../hooks/useMenu';
import { typography } from '../../theme/typography';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const menu = useMenu();

  const openItem = useCallback(
    (item) => router.push({ pathname: '/menu/[id]', params: { id: item.id } }),
    [router],
  );

  const listHeader = useMemo(
    () => (
      <View>
        <HeroBanner
          query={menu.query}
          onQueryChange={menu.setQuery}
          carouselItems={menu.allItems}
        />

        <Text style={styles.sectionTitle}>Order for delivery!</Text>
        <CategoryFilters selected={menu.categories} onToggle={menu.toggleCategory} />
        <View style={[styles.separator, styles.headerSeparator]} />
      </View>
    ),
    [menu.query, menu.setQuery, menu.allItems, menu.categories, menu.toggleCategory, styles],
  );

  let emptyView;
  if (menu.isLoading) {
    emptyView = <ActivityIndicator style={styles.state} size="large" color={colors.link} />;
  } else if (menu.error) {
    emptyView = (
      <View style={styles.state}>
        <Text style={styles.stateText}>{menu.error}</Text>
        <Button title="Try again" onPress={menu.retry} style={styles.retry} />
      </View>
    );
  } else {
    emptyView = (
      <View style={styles.state}>
        <Text style={styles.stateText}>No dishes match your search.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <BrandHeader
        right={
          <Avatar
            uri={user?.avatarUri}
            firstName={user?.firstName}
            lastName={user?.lastName}
            size={52}
            onPress={() => router.push('/profile')}
          />
        }
      />

      <FlatList
        data={menu.items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MenuItem item={item} onPress={openItem} />}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={emptyView}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    </View>
  );
}

function Separator() {
  const styles = useThemedStyles(createStyles);
  return <View style={styles.separator} />;
}

const createStyles = (colors) => ({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingBottom: 32,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.textStrong,
    paddingHorizontal: 20,
    marginTop: 28,
    marginBottom: 16,
  },
  separator: {
    height: 1,
    backgroundColor: colors.divider,
    marginHorizontal: 20,
  },
  headerSeparator: {
    marginTop: 24,
  },
  state: {
    padding: 32,
    alignItems: 'center',
  },
  stateText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  retry: {
    marginTop: 16,
    alignSelf: 'stretch',
  },
});
