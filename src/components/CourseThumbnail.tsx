import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';

interface CourseThumbnailProps {
  size?: number;
}

export function CourseThumbnail({ size = 74 }: CourseThumbnailProps) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Image
        source={require('../../assets/images/topper-card-img.png')}
        style={styles.image}
        contentFit="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    flexShrink: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
