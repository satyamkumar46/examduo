import { CategoryTabs } from '@/components/CategoryTabs';
import { CourseCard } from '@/components/CourseCard';
import { HeroCarousel } from '@/components/HeroCarousel';
import { HomeHeader } from '@/components/HomeHeader';
import { SearchBar } from '@/components/SearchBar';
import { SelectionsCard } from '@/components/SelectionsCard';
import { TopperCard } from '@/components/TopperCard';
import {
  COURSE_CATEGORIES,
  ExamCategory,
  HERO_SLIDES,
  RECOMMENDED_COURSES,
  SelectionExam,
  TARGET_EXAMS,
  TOPPERS,
} from '@/data/homeData';
import { useResponsive } from '@/hooks/useResponsive';
import type { RootStackParamList } from '@/navigation/types';
import { COLORS, FONTS, SPACING } from '@/theme/colors';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ENROLL_URL = 'https://examduo.ai/cat/practice';

export function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { contentWidth, horizontalPadding, fontScale } = useResponsive();
  const [selectedTarget, setSelectedTarget] = useState(TARGET_EXAMS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ExamCategory>('All');
  const [selectedExam, setSelectedExam] = useState<SelectionExam>('JEE Main');
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [cartCount] = useState<number>(0);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return RECOMMENDED_COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All' || course.category === selectedCategory;
      const matchesQuery =
        query.length === 0 ||
        course.title.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const handleOpenEnrollUrl = (item?: { title?: string }) => {
    navigation.navigate('EnrollWebView', {
      url: ENROLL_URL,
      title: item?.title ?? 'ExamDuo Practice',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.contentColumn, { width: contentWidth }]}>
          <HomeHeader
            userName="Harsh"
            selectedTarget={selectedTarget}
            onSelectTarget={setSelectedTarget}
            cartCount={cartCount}
            onPressCart={() =>
              Alert.alert(
                'Cart',
                cartCount > 0
                  ? `You have ${cartCount} item(s) in your cart.`
                  : 'Your cart is empty.'
              )
            }
            onPressNotifications={() =>
              Alert.alert('Notifications', 'You are all caught up!')
            }
          />

          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search courses, test series"
          />

          <HeroCarousel slides={HERO_SLIDES} onPressEnroll={handleOpenEnrollUrl} />

          {/* Recommended for you */}
          <View
            style={[
              styles.sectionHeader,
              { paddingHorizontal: horizontalPadding },
            ]}
          >
            <Text style={[styles.sectionTitle, { fontSize: fontScale(18) }]}>
              Recommended for you
            </Text>
          </View>

          <CategoryTabs
            categories={COURSE_CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <View
            style={[
              styles.coursesList,
              { paddingHorizontal: horizontalPadding },
            ]}
          >
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onPressEnroll={handleOpenEnrollUrl}
                  onPressCard={(c) =>
                    Alert.alert(
                      c.title,
                      `${c.dateRange} • ${c.price} (${c.discountLabel})`
                    )
                  }
                />
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>
                  No courses match your search.
                </Text>
              </View>
            )}
          </View>

          {/* Our selections */}
          <View
            style={[
              styles.sectionHeader,
              styles.selectionsHeader,
              { paddingHorizontal: horizontalPadding },
            ]}
          >
            <Text style={[styles.sectionTitle, { fontSize: fontScale(18) }]}>
              Our selections
            </Text>
          </View>

          <SelectionsCard
            selectedExam={selectedExam}
            selectedYear={selectedYear}
            onSelectExam={setSelectedExam}
            onSelectYear={setSelectedYear}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              styles.toppersList,
              { paddingHorizontal: horizontalPadding },
            ]}
          >
            {TOPPERS.map((topper) => (
              <TopperCard key={topper.id} topper={topper} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 130,
    alignItems: 'center',
  },
  contentColumn: {
    alignSelf: 'center',
  },
  sectionHeader: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  selectionsHeader: {
    marginTop: SPACING.xxl,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: FONTS.extraBold,
    color: COLORS.textPrimary,
    letterSpacing: -0.2,
  },
  coursesList: {
    paddingHorizontal: SPACING.lg,
    gap: 12,
  },
  emptyState: {
    paddingVertical: 28,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  toppersList: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 14,
    paddingBottom: 6,
    gap: 12,
  },
});
