import React, { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { requireOptionalNativeModule } from 'expo';
import type * as NetworkModule from 'expo-network';
import { Feather } from '@expo/vector-icons';
import { COLORS, FONTS, RADII, SPACING } from '@/theme/colors';

function getNetworkModule(): typeof NetworkModule | null {
  if (!requireOptionalNativeModule('ExpoNetwork')) {
    return null;
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('expo-network') as typeof NetworkModule;
  } catch {
    return null;
  }
}

function isConnectedToWifi(
  state: NetworkModule.NetworkState,
  Network: typeof NetworkModule
): boolean {
  return Boolean(
    state.isConnected && state.type === Network.NetworkStateType.WIFI
  );
}

export function WifiStatusPopup() {
  const [visible, setVisible] = useState(false);
  const [wifiConnected, setWifiConnected] = useState<boolean>(false);
  const prevWifiRef = useRef<boolean | null>(null);

  useEffect(() => {
    const Network = getNetworkModule();
    if (!Network) {
      return;
    }

    let isMounted = true;

    const handleStateUpdate = (state: NetworkModule.NetworkState) => {
      if (!isMounted) return;

      const currentlyWifi = isConnectedToWifi(state, Network);

      if (prevWifiRef.current === null) {
        prevWifiRef.current = currentlyWifi;
        return;
      }

      if (prevWifiRef.current !== currentlyWifi) {
        prevWifiRef.current = currentlyWifi;
        setWifiConnected(currentlyWifi);
        setVisible(true);
      }
    };

    Network.getNetworkStateAsync()
      .then((initialState) => {
        if (isMounted) {
          prevWifiRef.current = isConnectedToWifi(initialState, Network);
        }
      })
      .catch(() => {});

    const subscription = Network.addNetworkStateListener(handleStateUpdate);

    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, []);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => setVisible(false)}
    >
      <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
        <Pressable style={styles.card} onPress={() => {}}>
          <View
            style={[
              styles.iconCircle,
              wifiConnected
                ? styles.iconCircleConnected
                : styles.iconCircleDisconnected,
            ]}
          >
            <Feather
              name={wifiConnected ? 'wifi' : 'wifi-off'}
              size={28}
              color={wifiConnected ? '#16A34A' : '#DC2626'}
            />
          </View>

          <Text style={styles.title}>
            {wifiConnected
              ? 'Connected to Wi-Fi Network'
              : 'Not Connected to Wi-Fi Network'}
          </Text>

          <Text style={styles.subtitle}>
            {wifiConnected
              ? 'Your device is now connected to Wi-Fi.'
              : 'Wi-Fi has been turned off or disconnected.'}
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => setVisible(false)}
          >
            <Text style={styles.buttonText}>OK</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxl,
  },
  card: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxl,
    alignItems: 'center',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  iconCircleConnected: {
    backgroundColor: '#DCFCE7',
  },
  iconCircleDisconnected: {
    backgroundColor: '#FEE2E2',
  },
  title: {
    fontSize: 17,
    fontFamily: FONTS.extraBold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 23,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: SPACING.xl,
    lineHeight: 18,
  },
  button: {
    width: '100%',
    backgroundColor: '#1CB0F6',
    borderBottomWidth: 3.5,
    borderBottomColor: '#118ED1',
    paddingVertical: 11,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    borderBottomWidth: 1,
    transform: [{ translateY: 2.5 }],
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 14,
    fontFamily: FONTS.extraBold,
  },
});
