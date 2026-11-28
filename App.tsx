import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Nunito_400Regular,
  Nunito_500Medium,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  Nunito_900Black,
} from '@expo-google-fonts/nunito';
import { HomeScreen } from '@/screens/HomeScreen';
import { PlaceholderScreen } from '@/screens/PlaceholderScreen';
import { EnrollWebViewScreen } from '@/screens/EnrollWebViewScreen';
import { CustomTabBar } from '@/components/CustomTabBar';
import { WifiStatusPopup } from '@/components/WifiStatusPopup';
import type { RootStackParamList } from '@/navigation/types';

SplashScreen.preventAutoHideAsync().catch(() => {});

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MyCoursesScreen() {
  return (
    <PlaceholderScreen
      title="My Courses"
      subtitle="Your enrolled courses and test series will appear here."
      iconName="file-text"
    />
  );
}

function ScoreboardScreen() {
  return (
    <PlaceholderScreen
      title="Scoreboard"
      subtitle="Track your All India Rank, test performance, and analytics."
      iconName="award"
    />
  );
}

function CommunityScreen() {
  return (
    <PlaceholderScreen
      title="Community"
      subtitle="Discuss doubts and strategies with fellow aspirants."
      iconName="users"
    />
  );
}

function ProfileScreen() {
  return (
    <PlaceholderScreen
      title="Profile"
      subtitle="Manage your target exam, study goals, and account settings."
      iconName="user"
    />
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="My Courses" component={MyCoursesScreen} />
      <Tab.Screen name="Scoreboard" component={ScoreboardScreen} />
      <Tab.Screen name="Community" component={CommunityScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Nunito_400Regular,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Nunito_900Black,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="EnrollWebView" component={EnrollWebViewScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <WifiStatusPopup />
    </SafeAreaProvider>
  );
}
