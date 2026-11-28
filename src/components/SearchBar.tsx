import React from 'react';
import { Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useResponsive } from '@/hooks/useResponsive';
import { COLORS, FONTS, RADII, SPACING } from '@/theme/colors';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search courses, test series',
}: SearchBarProps) {
  const { horizontalPadding, scale, fontScale } = useResponsive();

  return (
    <View style={[styles.wrapper, { paddingHorizontal: horizontalPadding }]}>
      <View style={[styles.container, { height: scale(44) }]}>
        <Feather
          name="search"
          size={fontScale(17)}
          color={COLORS.textMuted}
          style={styles.icon}
        />
        <TextInput
          style={[styles.input, { fontSize: fontScale(14) }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textMuted}
          returnKeyType="search"
          clearButtonMode="while-editing"
          textAlignVertical={Platform.OS === 'android' ? 'center' : undefined}
        />
        {value.length > 0 && (
          <Pressable
            onPress={() => onChangeText('')}
            hitSlop={8}
            accessibilityLabel="Clear search"
          >
            <Feather name="x-circle" size={16} color={COLORS.textMuted} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    height: 44,
    borderWidth: 1,
    borderColor: '#ECEFF3',
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textPrimary,
    paddingVertical: 0,
  },
});
