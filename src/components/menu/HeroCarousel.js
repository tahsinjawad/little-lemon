import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, FlatList, Pressable, Text } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, useThemedStyles } from '../../context/ThemeContext';
import { getMenuImageUrl } from '../../api/menuApi';
import { typography } from '../../theme/typography';

const AUTO_PLAY_MS = 3000;
const RESUME_AFTER_MS = 4000;

// Infinite loop: the slides are repeated LOOPS times and the carousel starts in the middle.
// FlatList only renders slides near the viewport, so the long list is cheap.
const LOOPS = 100;

export default function HeroCarousel({ items, width = 140, height = 160 }) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const listRef = useRef(null);
  const isUserScrolling = useRef(false);
  const resumeTimer = useRef(null);
  const [failedIds, setFailedIds] = useState({});

  const count = items.length;
  const canLoop = count > 1;

  const slides = useMemo(
    () => (canLoop ? Array.from({ length: count * LOOPS }, (_, i) => items[i % count]) : items),
    [items, count, canLoop],
  );

  const startIndex = canLoop ? count * Math.floor(LOOPS / 2) : 0;
  const indexRef = useRef(startIndex);
  const [activeIndex, setActiveIndex] = useState(startIndex);

  useEffect(() => {
    indexRef.current = startIndex;
    setActiveIndex(startIndex);
    listRef.current?.scrollToOffset({ offset: startIndex * width, animated: false });
  }, [startIndex, width]);

  const goTo = useCallback(
    (index) => {
      let target = index;
      if (canLoop && target >= slides.length - count) {
        const middle = startIndex + (indexRef.current % count);
        listRef.current?.scrollToOffset({ offset: middle * width, animated: false });
        target = middle + 1;
      }
      listRef.current?.scrollToOffset({ offset: target * width, animated: true });
      indexRef.current = target;
      setActiveIndex(target);
    },
    [width, canLoop, slides.length, count, startIndex],
  );

  useEffect(() => {
    if (!canLoop) return undefined;
    const timer = setInterval(() => {
      if (!isUserScrolling.current) goTo(indexRef.current + 1);
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [canLoop, goTo]);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  function handleScrollBegin() {
    isUserScrolling.current = true;
    clearTimeout(resumeTimer.current);
  }

  function handleScrollEnd(event) {
    let index = Math.round(event.nativeEvent.contentOffset.x / width);

    // Near either end: jump silently to the same dish in the middle, so the loop never runs out
    if (canLoop && (index < count || index >= slides.length - count)) {
      index = startIndex + (index % count);
      listRef.current?.scrollToOffset({ offset: index * width, animated: false });
    }

    indexRef.current = index;
    setActiveIndex(index);

    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      isUserScrolling.current = false;
    }, RESUME_AFTER_MS);
  }

  if (count === 0) {
    return <View style={[styles.frame, { width, height }]} />;
  }

  const activeDish = activeIndex % count;

  return (
    <View>
      <View style={[styles.frame, { width, height }]}>
        <FlatList
          ref={listRef}
          data={slides}
          keyExtractor={(_, index) => String(index)}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={startIndex}
          getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
          initialNumToRender={3}
          windowSize={5}
          maxToRenderPerBatch={3}
          onScrollBeginDrag={handleScrollBegin}
          onMomentumScrollEnd={handleScrollEnd}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => goTo(indexRef.current + 1)}
              accessibilityRole="button"
              accessibilityLabel={`${item.name}. Tap for next photo`}
            >
              {failedIds[item.id] ? (
                <View style={[styles.placeholder, { width, height }]}>
                  <Ionicons name="image-outline" size={32} color={colors.textMuted} />
                  <Text style={styles.placeholderText} numberOfLines={2}>
                    {item.name}
                  </Text>
                </View>
              ) : (
                <Image
                  source={getMenuImageUrl(item.image)}
                  style={{ width, height, backgroundColor: colors.surface }}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                  transition={200}
                  onError={() => setFailedIds((current) => ({ ...current, [item.id]: true }))}
                />
              )}
            </Pressable>
          )}
        />
      </View>

      <View style={styles.dots}>
        {items.map((item, index) => (
          <View key={item.id} style={[styles.dot, index === activeDish && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const createStyles = (colors) => ({
  frame: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: 8,
    backgroundColor: colors.surface,
  },
  placeholderText: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(237, 239, 238, 0.4)',
  },
  dotActive: {
    width: 16,
    backgroundColor: colors.heroTitle,
  },
});
