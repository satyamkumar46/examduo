import { ExamCategory } from '@/data/homeData';
import { useResponsive } from '@/hooks/useResponsive';
import { COLORS, FONTS, RADII, SPACING } from '@/theme/colors';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

interface CategoryTabsProps {
  categories: ExamCategory[];
  selectedCategory: ExamCategory;
  onSelectCategory: (category: ExamCategory) => void;
}

export function CategoryTabs({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  const { horizontalPadding, scale, fontScale } = useResponsive();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[
        styles.container,
        { paddingHorizontal: horizontalPadding },
      ]}
    >
      {categories.map((category) => {
        const isActive = category === selectedCategory;
        return (
          <Pressable
            key={category}
            onPress={() => onSelectCategory(category)}
            style={({ pressed }) => [
              styles.chip,
              {
                paddingHorizontal: scale(18),
                paddingVertical: scale(10),
              },
              isActive ? styles.chipActive : styles.chipInactive,
              pressed && styles.pressed,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                { fontSize: fontScale(13.5) },
                isActive ? styles.chipTextActive : styles.chipTextInactive,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    gap: 10,
    paddingBottom: SPACING.md,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: COLORS.primaryLightBg,
    borderColor: COLORS.primaryBorder,
  },
  chipInactive: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.borderDefault,
  },
  chipText: {
    fontSize: 13.5,
  },
  chipTextActive: {
    color: COLORS.primaryDark,
    fontFamily: FONTS.extraBold,
  },
  chipTextInactive: {
    color: COLORS.textSecondary,
    fontFamily: FONTS.extraBold,
  },
  pressed: {
    opacity: 0.75,
  },
});
