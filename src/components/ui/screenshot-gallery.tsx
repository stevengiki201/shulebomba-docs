import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, radius, space } from '@/constants/theme';
import { SCREENSHOT_ASSETS } from '@/content/screenshot-assets';
import { SCREENSHOT_BY_ID } from '@/content/screenshots';
import { Icon } from '@/components/ui/icon';
import { Screenshot } from '@/components/ui/screenshot';

export type GalleryItem = {
  id: string;
  caption?: string;
  label?: string;
};

function getCaption(item: GalleryItem) {
  return item.caption ?? SCREENSHOT_BY_ID[item.id]?.caption ?? item.label ?? 'ShuleBomba screenshot';
}

export function ScreenshotGallery({
  items,
  layout = 'compact',
  maxWidth = 350,
  style,
}: {
  items: GalleryItem[];
  layout?: 'compact' | 'showcase';
  maxWidth?: number;
  style?: ViewStyle;
}) {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const [activeState, setActiveState] = useState(0);

  if (items.length === 0) return null;

  const activeIndex = Math.min(activeState, items.length - 1);
  const active = items[activeIndex];
  const activeCaption = getCaption(active);
  const hasMultiple = items.length > 1;
  const useSideList = layout === 'showcase' && width >= breakpoints.lg && items.length <= 4;

  const go = (delta: number) => {
    setActiveState((index) => (Math.min(index, items.length - 1) + delta + items.length) % items.length);
  };

  const stage = (
    <View style={[styles.stage, { maxWidth }]}>
      <Screenshot id={active.id} showCaption={false} maxWidth={maxWidth} />
      {hasMultiple ? (
        <View pointerEvents="box-none" style={styles.navLayer}>
          <Pressable
            onPress={() => go(-1)}
            accessibilityRole="button"
            accessibilityLabel={`Previous screenshot: ${activeCaption}`}
            hitSlop={8}
            style={({ pressed }) => [
              styles.navButton,
              {
                backgroundColor: theme.surface,
                borderColor: theme.borderStrong,
              },
              pressed && styles.pressed,
            ]}
          >
            <Icon name="chevronLeft" size={18} color={theme.text} strokeWidth={2.4} />
          </Pressable>
          <Pressable
            onPress={() => go(1)}
            accessibilityRole="button"
            accessibilityLabel={`Next screenshot: ${activeCaption}`}
            hitSlop={8}
            style={({ pressed }) => [
              styles.navButton,
              {
                backgroundColor: theme.surface,
                borderColor: theme.borderStrong,
              },
              pressed && styles.pressed,
            ]}
          >
            <Icon name="chevronRight" size={18} color={theme.text} strokeWidth={2.4} />
          </Pressable>
        </View>
      ) : null}
    </View>
  );

  const meta = (
    <View style={[styles.meta, { maxWidth }]}>
      <Text
        accessibilityLiveRegion="polite"
        style={[styles.caption, { color: theme.text }]}
      >
        {activeCaption}
      </Text>
      {hasMultiple ? (
        <View style={[styles.counter, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
          <Text style={[styles.counterText, { color: theme.muted }]}>
            {activeIndex + 1} / {items.length}
          </Text>
        </View>
      ) : null}
    </View>
  );

  const rail = hasMultiple ? (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.rail}
      style={styles.railScroll}
    >
      {items.map((item, index) => {
        const selected = index === activeIndex;
        const caption = getCaption(item);
        return (
          <Pressable
            key={item.id}
            onPress={() => setActiveState(index)}
            accessibilityRole="button"
            accessibilityLabel={`${caption}${selected ? ', current screenshot' : ''}`}
            style={({ pressed }) => [styles.thumbButton, pressed && styles.pressed]}
          >
            <View
              style={[
                styles.thumbFrame,
                {
                  borderColor: selected ? theme.brand : theme.border,
                  backgroundColor: theme.surface,
                },
              ]}
            >
              <Image
                source={SCREENSHOT_ASSETS[item.id]}
                style={styles.thumbImage}
                contentFit="cover"
                accessibilityLabel={caption}
                alt={caption}
              />
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  ) : null;

  if (useSideList) {
    return (
      <View style={[styles.showcase, style]}>
        {stage}
        <View style={styles.sideList}>
          <View style={styles.sideHeader}>
            <Text style={[styles.sideTitle, { color: theme.text }]}>Browse the screens</Text>
            <Text style={[styles.sideCount, { color: theme.muted }]}>{items.length} screens</Text>
          </View>
          {items.map((item, index) => {
            const selected = index === activeIndex;
            const caption = getCaption(item);
            return (
              <Pressable
                key={item.id}
                onPress={() => setActiveState(index)}
                accessibilityRole="button"
                accessibilityLabel={`${caption}${selected ? ', current screenshot' : ''}`}
                style={({ pressed }) => [
                  styles.screenItem,
                  {
                    backgroundColor: selected ? theme.surfaceAlt : 'transparent',
                    borderColor: selected ? theme.borderStrong : theme.border,
                  },
                  pressed && styles.pressed,
                ]}
              >
                <View
                  style={[
                    styles.screenThumb,
                    { borderColor: selected ? theme.brand : theme.border },
                  ]}
                >
                  <Image
                    source={SCREENSHOT_ASSETS[item.id]}
                    style={styles.screenThumbImage}
                    contentFit="cover"
                    accessibilityLabel={caption}
                    alt={caption}
                  />
                </View>
                <View style={styles.screenCopy}>
                  <Text style={[styles.screenKicker, { color: selected ? theme.brand : theme.muted }]}>
                    Screen {index + 1}
                  </Text>
                  <Text style={[styles.screenCaption, { color: theme.text }]}>{caption}</Text>
                </View>
                <Icon
                  name={selected ? 'checkCircle' : 'chevronRight'}
                  size={18}
                  color={selected ? theme.brand : theme.muted}
                />
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.wrap, style]}>
      {stage}
      {meta}
      {rail}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    alignItems: 'center',
    gap: space.sm,
  },
  stage: {
    width: '100%',
    alignSelf: 'center',
    position: 'relative',
  },
  navLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  navButton: {
    width: 30,
    height: 30,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.78,
  },
  meta: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    paddingHorizontal: 2,
  },
  caption: {
    flexShrink: 1,
    fontFamily: fonts.mono,
    fontSize: 11.5,
    lineHeight: 18,
    textAlign: 'center',
  },
  counter: {
    flexShrink: 0,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  counterText: {
    fontFamily: fonts.mono,
    fontSize: 10.5,
    lineHeight: 16,
    fontVariant: ['tabular-nums'],
  },
  railScroll: {
    width: '100%',
  },
  rail: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 2,
  },
  thumbButton: {
    width: 60,
  },
  thumbFrame: {
    width: '100%',
    aspectRatio: 900 / 1850,
    borderWidth: 1,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  showcase: {
    width: '100%',
    maxWidth: 980,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xxl,
  },
  sideList: {
    flex: 1,
    maxWidth: 520,
    gap: space.sm,
  },
  sideHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: space.sm,
    marginBottom: 2,
  },
  sideTitle: {
    fontFamily: fonts.mono,
    fontSize: 14,
    lineHeight: 20,
  },
  sideCount: {
    fontFamily: fonts.mono,
    fontSize: 11,
    lineHeight: 18,
  },
  screenItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 8,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  screenThumb: {
    width: 54,
    aspectRatio: 900 / 1850,
    borderWidth: 1,
    borderRadius: radius.sm,
    overflow: 'hidden',
    backgroundColor: '#F4F4F5',
  },
  screenThumbImage: {
    width: '100%',
    height: '100%',
  },
  screenCopy: {
    flex: 1,
    gap: 2,
  },
  screenKicker: {
    fontFamily: fonts.mono,
    fontSize: 10,
    lineHeight: 15,
    textTransform: 'uppercase',
  },
  screenCaption: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
  },
});
