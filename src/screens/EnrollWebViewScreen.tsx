import type { RootStackParamList } from '@/navigation/types';
import { COLORS, FONTS, RADII, SPACING } from '@/theme/colors';
import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TurboModuleRegistry,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { WebViewProps } from 'react-native-webview';

type Props = NativeStackScreenProps<RootStackParamList, 'EnrollWebView'>;

function getNativeWebView(): React.ComponentType<WebViewProps> | null {
  if (!TurboModuleRegistry.get('RNCWebViewModule')) {
    return null;
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('react-native-webview');
    return (mod.WebView ?? mod.default) as React.ComponentType<WebViewProps>;
  } catch {
    return null;
  }
}

export function EnrollWebViewScreen({ route, navigation }: Props) {
  const { url, title = 'ExamDuo Practice' } = route.params;
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const NativeWebView = getNativeWebView();

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Header Bar with Back to Home */}
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Back to Home"
          hitSlop={8}
        >
          <Feather name="arrow-left" size={20} color={COLORS.textPrimary} />
        </Pressable>

        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <Text style={styles.urlText} numberOfLines={1}>
            examduo.ai
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.reloadButton,
            pressed && styles.pressed,
          ]}
          onPress={handleRetry}
          accessibilityLabel="Reload page"
          hitSlop={8}
        >
          <Feather name="refresh-cw" size={18} color={COLORS.textPrimary} />
        </Pressable>
      </View>

      {/* WebView Container */}
      <View style={styles.webViewContainer}>
        {!NativeWebView ? (
          <View style={styles.errorContainer}>
            <View style={styles.errorIconCircle}>
              <Feather name="tool" size={26} color={COLORS.primaryDark} />
            </View>
            <Text style={styles.errorTitle}>Native rebuild required</Text>
            <Text style={styles.errorSubtitle}>
              Run `npx expo run:ios` or `npx expo run:android` once to include
              the WebView native module in this build.
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.retryButton,
                pressed && styles.retryButtonPressed,
              ]}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.retryButtonText}>Back to Home</Text>
            </Pressable>
          </View>
        ) : hasError ? (
          <View style={styles.errorContainer}>
            <View style={styles.errorIconCircle}>
              <Feather name="wifi-off" size={26} color={COLORS.primaryDark} />
            </View>
            <Text style={styles.errorTitle}>Unable to load page</Text>
            <Text style={styles.errorSubtitle}>
              Please check your internet connection and try again.
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.retryButton,
                pressed && styles.retryButtonPressed,
              ]}
              onPress={handleRetry}
            >
              <Text style={styles.retryButtonText}>Try Again</Text>
            </Pressable>
          </View>
        ) : (
          <NativeWebView
            key={reloadKey}
            source={{ uri: url }}
            style={styles.webView}
            onLoadStart={() => {
              setIsLoading(true);
              setHasError(false);
            }}
            onLoadEnd={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
            startInLoadingState={false}
            allowsBackForwardNavigationGestures
            javaScriptEnabled
            domStorageEnabled
          />
        )}

        {NativeWebView && isLoading && !hasError && (
          <View style={styles.loadingOverlay} pointerEvents="none">
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    backgroundColor: COLORS.white,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: RADII.sm,
    gap: 4,
    minWidth: 72,
  },
  backText: {
    fontSize: 14,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
  },
  titleBlock: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 14.5,
    fontFamily: FONTS.extraBold,
    color: COLORS.textPrimary,
  },
  urlText: {
    fontSize: 11,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  reloadButton: {
    width: 72,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  pressed: {
    opacity: 0.65,
  },
  webViewContainer: {
    flex: 1,
    position: 'relative',
    backgroundColor: COLORS.white,
  },
  webView: {
    flex: 1,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  errorIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primarySoftBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  errorTitle: {
    fontSize: 17,
    fontFamily: FONTS.extraBold,
    color: COLORS.textPrimary,
  },
  errorSubtitle: {
    fontSize: 13.5,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: SPACING.xl,
  },
  retryButton: {
    backgroundColor: '#1CB0F6',
    borderBottomWidth: 3.5,
    borderBottomColor: '#118ED1',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: RADII.md,
  },
  retryButtonPressed: {
    borderBottomWidth: 1,
    transform: [{ translateY: 2.5 }],
  },
  retryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontFamily: FONTS.extraBold,
  },
});
