import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme/theme';

type ReminderCardProps = {
  title: string;
  location: string;
  tag: string;
  accent: string;
};

export function ReminderCard({ title, location, tag, accent }: ReminderCardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: accent }]}>
      <View style={styles.cardHeader}>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.tag, { borderColor: accent }]}>
          <Text style={[styles.tagText, { color: accent }]}>{tag}</Text>
        </View>
      </View>
      <Text style={styles.location}>{location}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cloud,
    borderRadius: radius.lg,
    borderLeftWidth: 6,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.night,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 18,
    color: colors.ink,
    fontWeight: '700',
  },
  location: {
    fontSize: 14,
    color: colors.slate,
  },
  tag: {
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
