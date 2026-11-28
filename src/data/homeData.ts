export type ExamCategory = 'All' | 'JEE Main' | 'JEE Advanced' | 'NEET';
export type SelectionExam = 'JEE Main' | 'JEE Advanced';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  priceLabel: string;
  startDate: string;
  ctaLabel: string;
  gradient: string;
  fallbackColor: string;
}

export interface CourseItem {
  id: string;
  title: string;
  badgeTitle: string;
  badgeYear: string;
  dateRange: string;
  price: string;
  originalPrice: string;
  discountLabel: string;
  category: Exclude<ExamCategory, 'All'>;
  gradient: string;
  fallbackColor: string;
}

export interface SelectionStat {
  count: number;
  year: number;
  caption: string;
}

export interface TopperItem {
  id: string;
  name: string;
  examLabel: string;
  rankLabel: string;
  avatarUri: string;
  initials: string;
  avatarBg: string;
}

export const TARGET_EXAMS = [
  'JEE Main • Target 2027',
  'JEE Advanced • Target 2027',
  'NEET UG • Target 2027',
  'JEE Main • Target 2028',
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'uts-1',
    eyebrow: 'TEST SERIES • Target JEE Main 2027',
    title: 'UTS-I Ultimate Test Series',
    priceLabel: 'Starting at ₹999',
    startDate: 'Starts Nov 1st 2026',
    ctaLabel: 'Enroll',
    gradient: 'linear-gradient(120deg, #0074BA 0%, #008BD6 52%, #00A2F3 100%)',
    fallbackColor: '#008BD6',
  },
  {
    id: 'uts-2',
    eyebrow: 'CRASH COURSE • Target JEE Adv 2027',
    title: 'Rank Booster Live Batch',
    priceLabel: 'Starting at ₹1,999',
    startDate: 'Starts Nov 15th 2026',
    ctaLabel: 'Enroll',
    gradient: 'linear-gradient(120deg, #0369A1 0%, #0284C7 55%, #38BDF8 100%)',
    fallbackColor: '#0284C7',
  },
  {
    id: 'uts-3',
    eyebrow: 'MOCK TESTS • Target NEET 2027',
    title: 'All India Test Series',
    priceLabel: 'Starting at ₹799',
    startDate: 'Starts Dec 1st 2026',
    ctaLabel: 'Enroll',
    gradient: 'linear-gradient(120deg, #0F766E 0%, #0284C7 55%, #0EA5E9 100%)',
    fallbackColor: '#0284C7',
  },
];

export const COURSE_CATEGORIES: ExamCategory[] = [
  'All',
  'JEE Main',
  'JEE Advanced',
  'NEET',
];

export const RECOMMENDED_COURSES: CourseItem[] = [
  {
    id: 'course-1',
    title: 'CHAMP-III 2026-27',
    badgeTitle: 'CHAMP-III',
    badgeYear: '2026-27',
    dateRange: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    originalPrice: '₹4,284',
    discountLabel: '30% OFF',
    category: 'JEE Main',
    gradient: 'linear-gradient(145deg, #0066B3 0%, #0095E8 60%, #29B6F6 100%)',
    fallbackColor: '#0088DB',
  },
  {
    id: 'course-2',
    title: 'Prakhar Integrated-1 2027-28',
    badgeTitle: 'CHAMP-III',
    badgeYear: '2026-27',
    dateRange: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    originalPrice: '₹4,284',
    discountLabel: '30% OFF',
    category: 'JEE Advanced',
    gradient: 'linear-gradient(145deg, #0066B3 0%, #0095E8 60%, #29B6F6 100%)',
    fallbackColor: '#0088DB',
  },
  {
    id: 'course-3',
    title: 'CHAMP-III 2026-27',
    badgeTitle: 'CHAMP-III',
    badgeYear: '2026-27',
    dateRange: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    originalPrice: '₹4,284',
    discountLabel: '30% OFF',
    category: 'NEET',
    gradient: 'linear-gradient(145deg, #0066B3 0%, #0095E8 60%, #29B6F6 100%)',
    fallbackColor: '#0088DB',
  },
];

export const SELECTION_YEARS = [2026, 2025, 2024, 2023, 2022, 2021] as const;

export const SELECTION_STATS: Record<SelectionExam, Record<number, SelectionStat>> = {
  'JEE Main': {
    2026: { count: 2004, year: 2026, caption: 'All ranks under AIR 25,000' },
    2025: { count: 1842, year: 2025, caption: 'All ranks under AIR 25,000' },
    2024: { count: 1620, year: 2024, caption: 'All ranks under AIR 25,000' },
    2023: { count: 1485, year: 2023, caption: 'All ranks under AIR 25,000' },
    2022: { count: 1290, year: 2022, caption: 'All ranks under AIR 25,000' },
    2021: { count: 1105, year: 2021, caption: 'All ranks under AIR 25,000' },
  },
  'JEE Advanced': {
    2026: { count: 618, year: 2026, caption: 'All ranks under AIR 5,000' },
    2025: { count: 574, year: 2025, caption: 'All ranks under AIR 5,000' },
    2024: { count: 512, year: 2024, caption: 'All ranks under AIR 5,000' },
    2023: { count: 465, year: 2023, caption: 'All ranks under AIR 5,000' },
    2022: { count: 410, year: 2022, caption: 'All ranks under AIR 5,000' },
    2021: { count: 358, year: 2021, caption: 'All ranks under AIR 5,000' },
  },
};

export const TOPPERS: TopperItem[] = [
  {
    id: 'topper-1',
    name: 'Udyan Goyal',
    examLabel: 'JEE Advanced 2026',
    rankLabel: 'AIR 66',
    avatarUri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&crop=face',
    initials: 'UG',
    avatarBg: '#DBEAFE',
  },
  {
    id: 'topper-2',
    name: 'Dhruvi Chhabra',
    examLabel: 'JEE Advanced 2026',
    rankLabel: 'AIR 98',
    avatarUri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop&crop=face',
    initials: 'DC',
    avatarBg: '#FCE7F3',
  },
  {
    id: 'topper-3',
    name: 'Aarav Sharma',
    examLabel: 'JEE Main 2026',
    rankLabel: 'AIR 112',
    avatarUri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=face',
    initials: 'AS',
    avatarBg: '#E0F2FE',
  },
];
