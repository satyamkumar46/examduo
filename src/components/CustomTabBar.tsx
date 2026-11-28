import { useResponsive } from '@/hooks/useResponsive';
import { COLORS, FONTS } from '@/theme/colors';
import { Feather, Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type TabRouteName =
  | 'Home'
  | 'My Courses'
  | 'Scoreboard'
  | 'Community'
  | 'Profile';

function TabIcon({
  routeName,
  focused,
  size,
}: {
  routeName: TabRouteName;
  focused: boolean;
  size: number;
}) {
  const color = focused ? '#006BA6' : '#8A8A8A';

  switch (routeName) {
    case 'Home':
      return <Feather name="home" size={size} color={color} />;
    case 'My Courses':
      return <Feather name="file-text" size={size} color={color} />;
    case 'Scoreboard':
      return <Ionicons name="trophy-outline" size={size} color={color} />;
    case 'Community':
      return <Feather name="users" size={size} color={color} />;
    case 'Profile':
      return <Feather name="user" size={size} color={color} />;
  }
}

export function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { isSmallDevice, scale, fontScale } = useResponsive();
  const iconSize = scale(22);

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingBottom: Math.max(insets.bottom, 10),
          paddingLeft: Math.max(insets.left, 10),
          paddingRight: Math.max(insets.right, 10),
        },
      ]}
    >
      <View style={styles.barContainer}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : options.title ?? route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tabItem}
            >
              <View
                style={[
                  styles.iconContainer,
                  {
                    width: scale(48),
                    height: scale(44),
                  },
                  isFocused && styles.iconContainerActive,
                ]}
              >
                <TabIcon
                  routeName={route.name as TabRouteName}
                  focused={isFocused}
                  size={iconSize}
                />
              </View>
              <Text
                style={[
                  styles.label,
                  { fontSize: isSmallDevice ? 10 : fontScale(11.5) },
                  isFocused && styles.labelActive,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.white,
    paddingTop: 6,
    alignItems: 'center',
  },
  barContainer: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 600,
    backgroundColor: COLORS.white,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingTop: 10,
    paddingBottom: 10,
    paddingHorizontal: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  iconContainerActive: {
    backgroundColor: '#CDEFFF',
  },
  label: {
    fontSize: 11.5,
    fontFamily: FONTS.bold,
    color: '#8A8A8A',
  },
  labelActive: {
    color: '#006BA6',
    fontFamily: FONTS.extraBold,
  },
});
