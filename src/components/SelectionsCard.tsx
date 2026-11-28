import {
  SELECTION_STATS,
  SELECTION_YEARS,
  SelectionExam,
} from '@/data/homeData';
import { useResponsive } from '@/hooks/useResponsive';
import { COLORS, FONTS, RADII, SPACING } from '@/theme/colors';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface SelectionsCardProps {
  selectedExam: SelectionExam;
  selectedYear: number;
  onSelectExam: (exam: SelectionExam) => void;
  onSelectYear: (year: number) => void;
}

const EXAMS: SelectionExam[] = ['JEE Main', 'JEE Advanced'];

export function SelectionsCard({
  selectedExam,
  selectedYear,
  onSelectExam,
  onSelectYear,
}: SelectionsCardProps) {
  const { horizontalPadding, isSmallDevice, scale, fontScale } =
    useResponsive();
  const stat = SELECTION_STATS[selectedExam][selectedYear];

  return (
    <View
      style={[
        styles.card,
        {
          marginHorizontal: horizontalPadding,
          padding: isSmallDevice ? 12 : 16,
        },
      ]}
    >
      {/* Segmented Exam Control */}
      <View style={styles.segmentContainer}>
        {EXAMS.map((exam) => {
          const isActive = exam === selectedExam;
          return (
            <Pressable
              key={exam}
              onPress={() => onSelectExam(exam)}
              style={[
                styles.segmentButton,
                isActive && styles.segmentButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  { fontSize: fontScale(15) },
                  isActive && styles.segmentTextActive,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {exam}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Big Selection Metric */}
      <View style={styles.metricBlock}>
        <Text
          style={[
            styles.countText,
            { fontSize: fontScale(44), lineHeight: fontScale(50) },
          ]}
        >
          {stat.count}
        </Text>
        <Text style={[styles.subtitleText, { fontSize: fontScale(14) }]}>
          selections in {stat.year}
        </Text>
        <Text style={[styles.captionText, { fontSize: fontScale(12) }]}>
          {stat.caption}
        </Text>
      </View>

      {/* Year Selector Pills */}
      <View style={[styles.yearsRow, { gap: isSmallDevice ? 4 : 6 }]}>
        {SELECTION_YEARS.map((year) => {
          const isActive = year === selectedYear;
          return (
            <Pressable
              key={year}
              onPress={() => onSelectYear(year)}
              style={({ pressed }) => [
                styles.yearPill,
                { paddingVertical: scale(8) },
                isActive ? styles.yearPillActive : styles.yearPillInactive,
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[
                  styles.yearText,
                  { fontSize: isSmallDevice ? 10.5 : fontScale(12) },
                  isActive ? styles.yearTextActive : styles.yearTextInactive,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {year}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.segmentTrack,
    borderRadius: 10,
    padding: 3,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentButtonActive: {
    backgroundColor: COLORS.primarySoftBg,
  },
  segmentText: {
    fontSize: 15,
    fontFamily: FONTS.black,
    color: '#475569',
  },
  segmentTextActive: {
    color: COLORS.primaryDark,
    fontFamily: FONTS.black,
  },
  metricBlock: {
    alignItems: 'center',
    paddingTop: 18,
    paddingBottom: 20,
  },
  countText: {
    fontSize: 44,
    fontFamily: FONTS.extraBold,
    color: COLORS.textStrong,
    letterSpacing: -1,
    lineHeight: 50,
  },
  subtitleText: {
    fontSize: 14,
    fontFamily: FONTS.extraBold,
    color: '#334155',
    marginTop: 2,
  },
  captionText: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  yearsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  yearPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: RADII.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  yearPillActive: {
    backgroundColor: COLORS.primaryLightBg,
    borderColor: COLORS.primaryBorder,
  },
  yearPillInactive: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.borderDefault,
  },
  yearText: {
    fontSize: 12,
  },
  yearTextActive: {
    color: COLORS.primaryDark,
    fontFamily: FONTS.extraBold,
  },
  yearTextInactive: {
    color: '#475569',
    fontFamily: FONTS.extraBold,
  },
  pressed: {
    opacity: 0.75,
  },
});
