import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ReminderCard } from '../components/ReminderCard';
import { colors, radius, spacing } from '../theme/theme';

const reminders = [
  {
    id: '1',
    title: 'Buy carrots',
    location: 'Nearby: Fresh Market, 180m',
    tag: 'supermarket',
    accent: colors.leaf,
  },
  {
    id: '2',
    title: 'Pick up package',
    location: 'Specific place: Parcel Locker 2B',
    tag: 'post office',
    accent: colors.sky,
  },
  {
    id: '3',
    title: 'Get dog food',
    location: 'Nearby: Pet Store, 320m',
    tag: 'pet shop',
    accent: colors.coral,
  },
];

export function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Location-first reminders</Text>
          <Text style={styles.title}>Remember it when you arrive.</Text>
          <Text style={styles.subtitle}>
            Set a place, pick a category, and we will alert you right on time.
          </Text>
        </View>

        <View style={styles.cards}>
          {reminders.map((reminder) => (
            <ReminderCard key={reminder.id} {...reminder} />
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.addButton} activeOpacity={0.9}>
        <Text style={styles.addButtonText}>New reminder</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.mist,
  },
  scroll: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: 120,
  },
  header: {
    marginBottom: spacing.lg,
  },
  kicker: {
    textTransform: 'uppercase',
    letterSpacing: 1.6,
    color: colors.slate,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 30,
    color: colors.ink,
    fontWeight: '800',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    color: colors.slate,
    lineHeight: 22,
  },
  cards: {
    gap: spacing.md,
  },
  addButton: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    backgroundColor: colors.night,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    shadowColor: colors.night,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  addButtonText: {
    color: colors.cloud,
    fontSize: 16,
    fontWeight: '700',
  },
  glowTop: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.amber,
    opacity: 0.18,
    top: -140,
    right: -80,
  },
  glowBottom: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: colors.leaf,
    opacity: 0.12,
    bottom: -120,
    left: -60,
  },
});
