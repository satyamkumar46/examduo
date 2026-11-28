import { HeroSlide } from '@/data/homeData';
import { useResponsive } from '@/hooks/useResponsive';
import { COLORS, FONTS, SPACING } from '@/theme/colors';
import { Image } from 'expo-image';
import { useRef, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface HeroCarouselProps {
  slides: HeroSlide[];
  onPressEnroll: (slide: HeroSlide) => void;
}

export function HeroCarousel({ slides, onPressEnroll }: HeroCarouselProps) {
  const { contentWidth, horizontalPadding, scale, fontScale } = useResponsive();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<HeroSlide>>(null);

  const cardHeight = scale(214);
  const charWidth = scale(148);
  const charHeight = scale(138);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / contentWidth);
    if (index >= 0 && index < slides.length && index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <View style={styles.wrapper}>
      <FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View
            style={[
              styles.slidePage,
              { width: contentWidth, paddingHorizontal: horizontalPadding },
            ]}
          >
            <View
              style={[
                styles.card,
                {
                  height: cardHeight,
                  paddingTop: scale(24),
                  paddingBottom: scale(16),
                  paddingHorizontal: scale(18),
                  backgroundColor: item.fallbackColor,
                  backgroundImage: item.gradient,
                },
              ]}
            >
              {/* Top header spans full width above character */}
              <View style={styles.headerBlock}>
                <Text
                  style={[styles.eyebrow, { fontSize: fontScale(12) }]}
                  numberOfLines={1}
                >
                  {item.eyebrow}
                </Text>
                <Text
                  style={[
                    styles.title,
                    { fontSize: fontScale(21), lineHeight: fontScale(26) },
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {item.title}
                </Text>
              </View>

              {/* Middle pricing block */}
              <View style={[styles.priceBlock, { paddingRight: charWidth - 4 }]}>
                <Text
                  style={[
                    styles.priceLabel,
                    { fontSize: fontScale(19), lineHeight: fontScale(24) },
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {item.priceLabel}
                </Text>
                <Text
                  style={[styles.startDate, { fontSize: fontScale(12.5) }]}
                  numberOfLines={1}
                >
                  {item.startDate}
                </Text>
              </View>

              {/* Bottom-left Enroll CTA */}
              <Pressable
                style={({ pressed }) => [
                  styles.ctaButton,
                  {
                    paddingHorizontal: scale(16),
                    paddingVertical: scale(5),
                  },
                  pressed && styles.ctaPressed,
                ]}
                onPress={() => onPressEnroll(item)}
              >
                <Text style={[styles.ctaText, { fontSize: fontScale(12.5) }]}>
                  {item.ctaLabel}
                </Text>
              </Pressable>

              {/* Bottom-right character illustration */}
              <Image
                source={require('../../assets/images/char-img.png')}
                style={[
                  styles.characterImage,
                  { width: charWidth, height: charHeight },
                ]}
                contentFit="contain"
                contentPosition="bottom right"
              />
            </View>
          </View>
        )}
      />

      <View style={styles.pagination}>
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <Pressable
              key={slide.id}
              onPress={() => {
                setActiveIndex(index);
                flatListRef.current?.scrollToOffset({
                  offset: index * contentWidth,
                  animated: true,
                });
              }}
              hitSlop={6}
            >
              <View
                style={[
                  styles.dot,
                  isActive ? styles.dotActive : styles.dotInactive,
                ]}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.xl,
  },
  slidePage: {
    paddingHorizontal: SPACING.lg,
  },
  card: {
    height: 214,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    paddingHorizontal: 18,
    paddingTop: 26,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  headerBlock: {
    zIndex: 2,
    paddingRight: 4,
  },
  eyebrow: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: 'rgba(255, 255, 255, 0.94)',
    letterSpacing: 0.15,
  },
  title: {
    fontSize: 21,
    fontFamily: FONTS.extraBold,
    color: COLORS.white,
    marginTop: 7,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  priceBlock: {
    zIndex: 2,
    paddingRight: 146,
  },
  priceLabel: {
    fontSize: 19,
    fontFamily: FONTS.extraBold,
    color: COLORS.white,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  startDate: {
    fontSize: 12.5,
    fontFamily: FONTS.regular,
    color: 'rgba(255, 255, 255, 0.92)',
    marginTop: 2,
  },
  ctaButton: {
    zIndex: 2,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  ctaPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  ctaText: {
    color: '#007CC3',
    fontSize: 15,
    fontFamily: FONTS.black,
  },
  characterImage: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 148,
    height: 138,
    zIndex: 1,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    gap: 5,
  },
  dot: {
    height: 5,
    borderRadius: 3,
  },
  dotActive: {
    width: 18,
    backgroundColor: COLORS.primary,
  },
  dotInactive: {
    width: 5,
    backgroundColor: COLORS.dotInactive,
  },
});
