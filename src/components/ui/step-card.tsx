import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/context/theme-context';
import { fonts, space } from '@/constants/theme';
import type { WorkflowStep } from '@/content/workflow';

export function StepCard({ step }: { step: WorkflowStep }) {
  const { theme } = useTheme();

  return (
    <View style={[styles.card, { borderColor: theme.border }]}>
      <Text style={[styles.number, { color: theme.muted }]}>{step.number}</Text>
      <Text style={[styles.title, { color: theme.text }]}>{step.title}</Text>
      <Text style={[styles.description, { color: theme.muted }]}>{step.description}</Text>
      <View style={styles.details}>
        {step.details.map((detail) => (
          <View key={detail} style={styles.detailRow}>
            <Text style={[styles.dash, { color: theme.borderStrong }]}>—</Text>
            <Text style={[styles.detail, { color: theme.textSoft }]}>{detail}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 240,
    borderTopWidth: 1,
    paddingTop: space.md,
    gap: 6,
  },
  number: {
    fontFamily: fonts.mono,
    fontSize: 11.5,
  },
  title: {
    fontFamily: fonts.mono,
    fontSize: 15,
    lineHeight: 22,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
  },
  details: {
    gap: 4,
    marginTop: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  dash: {
    fontFamily: fonts.mono,
    fontSize: 11,
    lineHeight: 20,
  },
  detail: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 20,
  },
});
