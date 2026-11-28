import { CourseThumbnail } from '@/components/CourseThumbnail';
import { CourseItem } from '@/data/homeData';
import { useResponsive } from '@/hooks/useResponsive';
import { COLORS, FONTS, RADII, SPACING } from '@/theme/colors';
import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface CourseCardProps {
  course: CourseItem;
  onPressEnroll: (course: CourseItem) => void;
  onPressCard?: (course: CourseItem) => void;
}

export function CourseCard({
  course,
  onPressEnroll,
  onPressCard,
}: CourseCardProps) {
  const { isSmallDevice, scale, fontScale } = useResponsive();
  const thumbnailSize = isSmallDevice ? 62 : scale(74);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { padding: isSmallDevice ? 10 : 12 },
        pressed && styles.cardPressed,
      ]}
      onPress={() => onPressCard?.(course)}
    >
      <CourseThumbnail size={thumbnailSize} />

      <View
        style={[
          styles.content,
          {
            marginLeft: isSmallDevice ? 10 : SPACING.md,
            minHeight: thumbnailSize,
          },
        ]}
      >
        <View style={styles.topInfo}>
          <Text
            style={[styles.title, { fontSize: fontScale(14.5) }]}
            numberOfLines={1}
          >
            {course.title}
          </Text>

          <View style={styles.dateRow}>
            <Feather
              name="calendar"
              size={fontScale(12)}
              color={COLORS.textMuted}
              style={styles.calendarIcon}
            />
            <Text
              style={[styles.dateText, { fontSize: fontScale(11.5) }]}
              numberOfLines={1}
            >
              {course.dateRange}
            </Text>
          </View>
        </View>

        <View style={[styles.bottomRow, { gap: isSmallDevice ? 5 : 8 }]}>
          <View style={[styles.priceGroup, { gap: isSmallDevice ? 4 : 5 }]}>
            <Text
              style={[styles.price, { fontSize: fontScale(14) }]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {course.price}
            </Text>
            <Text
              style={[styles.originalPrice, { fontSize: fontScale(11.5) }]}
              numberOfLines={1}
            >
              {course.originalPrice}
            </Text>
            <View style={styles.discountBadge}>
              <Text
                style={[styles.discountText, { fontSize: fontScale(10) }]}
                numberOfLines={1}
              >
                {course.discountLabel}
              </Text>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.enrollBtn,
              {
                paddingHorizontal: isSmallDevice ? 11 : scale(15),
                paddingVertical: isSmallDevice ? 5 : 7,
              },
              pressed && styles.enrollBtnPressed,
            ]}
            onPress={() => onPressEnroll(course)}
            hitSlop={4}
          >
            <Text style={[styles.enrollBtnText, { fontSize: fontScale(12.5) }]}>
              Enroll
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  cardPressed: {
    backgroundColor: '#FAFBFD',
  },
  content: {
    flex: 1,
    marginLeft: SPACING.md,
    minHeight: 74,
    justifyContent: 'space-between',
    paddingVertical: 1,
  },
  topInfo: {
    gap: 3,
  },
  title: {
    fontSize: 14.5,
    fontFamily: FONTS.extraBold,
    color: COLORS.textPrimary,
    lineHeight: 19,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarIcon: {
    marginRight: 5,
  },
  dateText: {
    fontSize: 11.5,
    color: COLORS.textSecondary,
    fontFamily: FONTS.medium,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 8,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 1,
  },
  price: {
    fontSize: 14,
    fontFamily: FONTS.extraBold,
    color: COLORS.textPrimary,
  },
  originalPrice: {
    fontSize: 11.5,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: COLORS.badgeAmberBg,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 5,
  },
  discountText: {
    fontSize: 10,
    fontFamily: FONTS.bold,
    color: COLORS.badgeAmberText,
  },
  enrollBtn: {
    backgroundColor: '#1CB0F6',
    borderBottomWidth: 3,
    borderBottomColor: '#118ED1',
    paddingHorizontal: 15,
    paddingVertical: 4,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  enrollBtnPressed: {
    borderBottomWidth: 1,
    transform: [{ translateY: 2 }],
  },
  enrollBtnText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontFamily: FONTS.black,
  },
});
