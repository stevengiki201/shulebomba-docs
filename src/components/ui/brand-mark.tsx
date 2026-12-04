import React from 'react';
import { Image, StyleSheet, View, type ViewStyle } from 'react-native';
import { radius } from '@/constants/theme';

export function BrandMark({
  size = 40,
  style,
  framed = false,
}: {
  size?: number;
  style?: ViewStyle;
  framed?: boolean;
}) {
  return (
    <View
      style={[
        styles.wrap,
        {
          width: size,
          height: size,
          borderRadius: Math.max(radius.sm, Math.round(size * 0.26)),
        },
        framed && styles.framed,
        style,
      ]}
    >
      <Image
        source={require('../../../assets/images/app-icon.png')}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel="ShuleBomba"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  framed: {
    borderWidth: 1,
    borderColor: '#E4E4E7',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
