import { TopperItem } from '@/data/homeData';
import { useResponsive } from '@/hooks/useResponsive';
import { COLORS, FONTS, RADII } from '@/theme/colors';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

interface TopperCardProps {
  topper: TopperItem;
}

export function TopperCard({ topper }: TopperCardProps) {
  const { contentWidth, scale, fontScale } = useResponsive();
  const cardWidth = Math.min(Math.round(contentWidth * 0.68), 280);
  const avatarSize = scale(40);

  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <View
        style={[
          styles.avatarWrap,
          {
            width: avatarSize,
            height: avatarSize,
            borderRadius: avatarSize / 2,
            backgroundColor: topper.avatarBg,
          },
        ]}
      >
        <Text style={styles.initials}>{topper.initials}</Text>
        <Image
          source={{ uri: topper.avatarUri }}
          style={styles.avatar}
          contentFit="cover"
          transition={200}
        />
      </View>

      <View style={styles.info}>
        <Text
          style={[styles.name, { fontSize: fontScale(13.5) }]}
          numberOfLines={1}
        >
          {topper.name}
        </Text>
        <Text
          style={[styles.examLabel, { fontSize: fontScale(11.5) }]}
          numberOfLines={1}
        >
          {topper.examLabel}
        </Text>
      </View>

      <View style={styles.rankBadge}>
        <Text
          style={[styles.rankText, { fontSize: fontScale(11.5) }]}
          numberOfLines={1}
        >
          {topper.rankLabel}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardColor,
    borderRadius: RADII.lg,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    minWidth: 244,
  },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  initials: {
    fontSize: 13,
    fontFamily: FONTS.extraBold,
    color: COLORS.primaryDark,
  },
  avatar: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  info: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
  },
  name: {
    fontSize: 13.5,
    fontFamily: FONTS.extraBold,
    color: COLORS.textPrimary,
  },
  examLabel: {
    fontSize: 11.5,
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  rankBadge: {
    backgroundColor: COLORS.primarySoftBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  rankText: {
    fontSize: 11.5,
    fontFamily: FONTS.extraBold,
    color: COLORS.primaryDark,
  },
});
