import React from 'react';
import { Image, StyleSheet, type ImageStyle } from 'react-native';

interface BrandLogoProps {
  size?: number;
  style?: ImageStyle;
}

/** Zestly app emblem rendered from bundled vector-exported PNG asset. */
export function BrandLogo({ size = 76, style }: BrandLogoProps) {
  return (
    <Image
      source={require('../../../assets/splash-icon.png')}
      style={[
        styles.logo,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.24),
        },
        style,
      ]}
      resizeMode="contain"
      accessibilityLabel="Zestly logo"
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    overflow: 'hidden',
  },
});
