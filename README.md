# ExamDuo

A responsive React Native (Expo) mobile app for exam preparation featuring a course discovery Home screen, in-app enrollment WebView, and real-time Wi-Fi connectivity alerts.

## Features

- **Home Screen UI**: Header with target exam selector, live search bar, paging hero carousel, category filter chips (`All`, `JEE Main`, `JEE Advanced`, `NEET`), recommended course cards, interactive selections stats (`2021–2026`), toppers carousel, and floating bottom tab bar.
- **In-App Enroll WebView**: Tapping **Enroll** on any course or banner opens `https://examduo.ai/cat/practice` inside the app via `react-native-webview` with a **Home** back button, reload action, and offline retry state.
- **Wi-Fi Status Pop-Up**: Listens to network changes via `expo-network` and shows a modal pop-up (`"Connected to Wi-Fi Network"` / `"Not Connected to Wi-Fi Network"`) whenever Wi-Fi is toggled on or off.
- **Responsive Design & Typography**: Styled with **Nunito** (`@expo-google-fonts/nunito`) and a dynamic `useResponsive` hook for small phones, large phones, and tablets on both iOS and Android.

## Tech Stack

- **Expo** (SDK 58) & **React Native** (0.88) + **TypeScript**
- **React Navigation** (`@react-navigation/native-stack`, `@react-navigation/bottom-tabs`)
- **react-native-webview**, **expo-network**, **expo-image**, **@expo/vector-icons**, **@expo-google-fonts/nunito**

## Project Structure

```text
├── App.tsx                       # Root stack + bottom tab navigation & font loading
├── assets/images/                # Local artwork (character & course badge images)
└── src/
    ├── components/               # Modular UI components & WifiStatusPopup
    ├── data/homeData.ts          # Typed course, banner, selection & topper data
    ├── hooks/useResponsive.ts    # Cross-device scaling & breakpoint helper
    ├── navigation/types.ts       # RootStackParamList types
    ├── screens/                  # HomeScreen, EnrollWebViewScreen, PlaceholderScreen
    └── theme/colors.ts           # Color, spacing, radius & Nunito font tokens
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run on iOS (builds native modules: expo-network, react-native-webview)
npx expo run:ios

# 3. Or run on Android
npx expo run:android
```

## Type Check

```bash
npx tsc --noEmit
```
