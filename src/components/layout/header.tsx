import { Link, usePathname } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { useWindowWidth } from '@/hooks/use-window-width';
import { breakpoints, fonts, layout, radius, space } from '@/constants/theme';
import { NAV, PRIMARY_NAV, SITE } from '@/content/site';
import { BrandMark } from '@/components/ui/brand-mark';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

export function Header() {
  const { theme } = useTheme();
  const width = useWindowWidth();
  const { height } = useWindowDimensions();
  const isDesktop = width >= breakpoints.lg;
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <View style={[styles.header, { backgroundColor: theme.header, borderBottomColor: theme.border }]}>
      <View style={[styles.inner, { maxWidth: layout.maxWidth }]}>
        <Link href="/" asChild>
          <Pressable
            onPress={() => setMenuOpen(false)}
            accessibilityRole="link"
            accessibilityLabel="ShuleBomba documentation home"
            style={styles.brand}
          >
            <BrandMark size={26} />
            <Text style={[styles.wordmark, { color: theme.text }]}>ShuleBomba</Text>
            <Text style={[styles.submark, { color: theme.muted }]}>/ docs</Text>
          </Pressable>
        </Link>

        {isDesktop ? (
          <View style={styles.nav}>
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link key={item.href} href={item.href as never} asChild>
                  <Pressable accessibilityRole="link">
                    <View
                      style={[
                        styles.navItem,
                        { borderBottomColor: active ? theme.text : 'transparent' },
                      ]}
                    >
                      <Text style={[styles.navLabel, { color: active ? theme.text : theme.muted }]}>
                        {item.label}
                      </Text>
                    </View>
                  </Pressable>
                </Link>
              );
            })}
          </View>
        ) : null}

        <View style={styles.actions}>
          {isDesktop ? (
            <Button label="Get the app" href={SITE.playStore} external size="sm" />
          ) : (
            <Pressable
              onPress={() => setMenuOpen((open) => !open)}
              accessibilityRole="button"
              accessibilityLabel="Toggle navigation menu"
              accessibilityState={{ expanded: menuOpen }}
              style={[styles.iconButton, { borderColor: theme.border, backgroundColor: theme.surface }]}
            >
              <Icon name={menuOpen ? 'x' : 'menu'} size={18} color={theme.text} />
            </Pressable>
          )}
        </View>
      </View>

      {!isDesktop && menuOpen ? (
        <View
          style={[
            styles.mobileMenu,
            {
              top: layout.headerHeight,
              maxHeight: Math.max(0, height - layout.headerHeight),
              borderTopColor: theme.border,
              borderBottomColor: theme.border,
              backgroundColor: theme.background,
            },
          ]}
        >
          <ScrollView
            style={[styles.mobileScroll, { maxHeight: Math.max(0, height - layout.headerHeight) }]}
            contentContainerStyle={styles.mobileContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={[styles.mobileInner, { maxWidth: layout.maxWidth }]}>
              {NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link key={item.href} href={item.href as never} asChild>
                    <Pressable onPress={() => setMenuOpen(false)} accessibilityRole="link">
                      <View style={[styles.mobileItem, { borderBottomColor: theme.border }]}>
                        <Text style={[styles.mobileLabel, { color: active ? theme.text : theme.muted }]}>
                          {item.label}
                        </Text>
                        {item.description ? (
                          <Text style={[styles.mobileDescription, { color: theme.muted }]}>{item.description}</Text>
                        ) : null}
                      </View>
                    </Pressable>
                  </Link>
                );
              })}
              <View style={styles.mobileCta}>
                <Button label="Download on Google Play" href={SITE.playStore} external fullWidth size="sm" />
              </View>
            </View>
          </ScrollView>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    borderBottomWidth: 1,
    zIndex: 50,
  },
  inner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: space.lg,
    height: layout.headerHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  wordmark: {
    fontFamily: fonts.mono,
    fontSize: 14,
    letterSpacing: -0.2,
  },
  submark: {
    fontFamily: fonts.mono,
    fontSize: 12,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    marginLeft: 'auto',
  },
  navItem: {
    paddingVertical: 4,
    borderBottomWidth: 1,
  },
  navLabel: {
    fontFamily: fonts.mono,
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  iconButton: {
    width: 34,
    height: 34,
    borderWidth: 1,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileMenu: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 60,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  mobileScroll: {
    width: '100%',
  },
  mobileContent: {
    width: '100%',
  },
  mobileInner: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
    paddingBottom: space.lg,
  },
  mobileItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    gap: 2,
  },
  mobileLabel: {
    fontFamily: fonts.mono,
    fontSize: 14,
  },
  mobileDescription: {
    fontFamily: fonts.body,
    fontSize: 12,
  },
  mobileCta: {
    marginTop: space.md,
  },
});
