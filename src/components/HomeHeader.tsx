import { TARGET_EXAMS } from '@/data/homeData';
import { useResponsive } from '@/hooks/useResponsive';
import { COLORS, FONTS, RADII, SPACING } from '@/theme/colors';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface HomeHeaderProps {
  userName: string;
  selectedTarget: string;
  onSelectTarget: (target: string) => void;
  onPressCart: () => void;
  onPressNotifications: () => void;
  cartCount?: number;
}

export function HomeHeader({
  userName,
  selectedTarget,
  onSelectTarget,
  onPressCart,
  onPressNotifications,
  cartCount = 0,
}: HomeHeaderProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const { horizontalPadding, scale, fontScale } = useResponsive();
  const avatarSize = scale(42);

  return (
    <View style={[styles.container, { paddingHorizontal: horizontalPadding }]}>
      <View style={styles.leftRow}>
        <View
          style={[
            styles.avatarWrapper,
            {
              width: avatarSize,
              height: avatarSize,
              borderRadius: avatarSize / 2,
            },
          ]}
        >
          <Image
            source={require('../../assets/images/char-img.png')}
            style={{ width: avatarSize, height: avatarSize + 4 }}
            contentFit="cover"
            contentPosition="top"
          />
        </View>

        <View style={styles.greetingContainer}>
          <Text
            style={[styles.greetingText, { fontSize: fontScale(16) }]}
            numberOfLines={1}
          >
            Hi, {userName}
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.targetRow,
              pressed && styles.pressed,
            ]}
            onPress={() => setModalVisible(true)}
            hitSlop={8}
          >
            <Text
              style={[styles.targetText, { fontSize: fontScale(13) }]}
              numberOfLines={1}
            >
              {selectedTarget}
            </Text>
            <Feather
              name="chevron-down"
              size={fontScale(14)}
              color={COLORS.primaryDark}
              style={styles.chevron}
            />
          </Pressable>
        </View>
      </View>

      <View style={styles.rightRow}>
        <Pressable
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
          onPress={onPressCart}
          accessibilityLabel="Shopping Cart"
          hitSlop={6}
        >
          <Feather name="shopping-cart" size={20} color={COLORS.textPrimary} />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
          onPress={onPressNotifications}
          accessibilityLabel="Notifications"
          hitSlop={6}
        >
          <Feather name="bell" size={20} color={COLORS.textPrimary} />
        </Pressable>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Select Target Exam</Text>
            {TARGET_EXAMS.map((target) => {
              const isSelected = target === selectedTarget;
              return (
                <Pressable
                  key={target}
                  style={[
                    styles.modalOption,
                    isSelected && styles.modalOptionActive,
                  ]}
                  onPress={() => {
                    onSelectTarget(target);
                    setModalVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.modalOptionText,
                      isSelected && styles.modalOptionTextActive,
                    ]}
                  >
                    {target}
                  </Text>
                  {isSelected && (
                    <Feather name="check" size={18} color={COLORS.primaryDark} />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING.sm,
  },
  avatarWrapper: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginRight: SPACING.md,
  },
  avatar: {
    width: 42,
    height: 46,
  },
  greetingContainer: {
    flex: 1,
  },
  greetingText: {
    fontSize: 16,
    fontFamily: FONTS.extraBold,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  targetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  targetText: {
    fontSize: 13,
    fontFamily: FONTS.extraBold,
    color: COLORS.primaryDark,
  },
  chevron: {
    marginLeft: 3,
    marginTop: 1,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBtn: {
    padding: 4,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontFamily: FONTS.bold,
  },
  pressed: {
    opacity: 0.65,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  modalSheet: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  modalTitle: {
    fontSize: 16,
    fontFamily: FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  modalOptionActive: {
    backgroundColor: COLORS.primaryLightBg,
    borderColor: COLORS.primaryBorder,
  },
  modalOptionText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textPrimary,
  },
  modalOptionTextActive: {
    color: COLORS.primaryDark,
    fontFamily: FONTS.semiBold,
  },
});
