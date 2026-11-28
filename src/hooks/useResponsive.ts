import { PixelRatio, useWindowDimensions } from 'react-native';

const BASE_WIDTH = 390;
const MAX_CONTENT_WIDTH = 600;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isSmallDevice = width < 360;
  const isTablet = width >= 600;
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH);

  const widthRatio = clamp(contentWidth / BASE_WIDTH, 0.84, 1.16);
  const fontRatio = clamp(contentWidth / BASE_WIDTH, 0.88, 1.12);

  const scale = (size: number) =>
    PixelRatio.roundToNearestPixel(size * widthRatio);

  const fontScale = (size: number) =>
    PixelRatio.roundToNearestPixel(size * fontRatio);

  const horizontalPadding = isSmallDevice ? 12 : isTablet ? 24 : 16;

  return {
    width,
    height,
    contentWidth,
    isSmallDevice,
    isTablet,
    horizontalPadding,
    scale,
    fontScale,
  };
}
