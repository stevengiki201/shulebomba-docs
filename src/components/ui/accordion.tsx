import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, space } from '@/constants/theme';
import { Icon } from '@/components/ui/icon';

export type AccordionItem = {
  question: string;
  answer: string;
  category?: string;
};

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpen?: number | null;
}) {
  const { theme } = useTheme();
  const [open, setOpen] = useState<number[]>(defaultOpen === null ? [] : [defaultOpen]);

  const toggle = (index: number) => {
    setOpen((current) => {
      if (current.includes(index)) return current.filter((item) => item !== index);
      return allowMultiple ? [...current, index] : [index];
    });
  };

  return (
    <View style={[styles.list, { borderTopColor: theme.border }]}>
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        return (
          <View key={item.question} style={[styles.item, { borderBottomColor: theme.border }]}>
            <Pressable
              onPress={() => toggle(index)}
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              style={styles.trigger}
            >
              <View style={styles.triggerText}>
                {item.category ? (
                  <Text style={[styles.category, { color: theme.muted }]}>{item.category}</Text>
                ) : null}
                <Text style={[styles.question, { color: theme.text }]}>{item.question}</Text>
              </View>
              <Icon name={isOpen ? 'minus' : 'plus'} size={15} color={theme.muted} />
            </Pressable>
            {isOpen ? (
              <View style={styles.answerWrap}>
                <Text style={[styles.answer, { color: theme.textSoft }]}>{item.answer}</Text>
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    borderTopWidth: 1,
  },
  item: {
    borderBottomWidth: 1,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    paddingVertical: space.md,
  },
  triggerText: {
    flex: 1,
    gap: 3,
  },
  category: {
    fontFamily: fonts.mono,
    fontSize: 10.5,
    textTransform: 'uppercase',
  },
  question: {
    fontFamily: fonts.bodySemi,
    fontSize: 15,
    lineHeight: 23,
  },
  answerWrap: {
    paddingBottom: space.md,
    paddingRight: space.lg,
    maxWidth: 680,
  },
  answer: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 23,
  },
});
