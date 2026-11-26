import {StyleSheet} from 'react-native';

import {colors} from '../../theme/colors';
import {spacing} from '../../theme/spacing';
import {typography} from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  content: {
    padding: spacing.xl,
    paddingBottom: 40,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    fontSize: 15,
    color: colors.textSecondary,
  },

  header: {
    marginBottom: 28,
  },

  greeting: {
    ...typography.captionMedium,
    color: colors.textSecondary,
  },

  title: {
    marginTop: spacing.xs,
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
  },

  subtitle: {
    marginTop: 5,
    fontSize: 15,
    color: colors.textSecondary,
  },

  dateBadge: {
    alignSelf: 'flex-start',
    marginTop: 14,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#E8F0FE',
  },

  dateBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },

  recordAvailable: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.success,
    backgroundColor: colors.successLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  viewAll: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563EB',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: spacing.lg,
  },

  statCard: {
    flex: 1,
    minHeight: 145,
    padding: 13,
    borderRadius: 18,
    backgroundColor: colors.surface,
    elevation: 2,
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  icon: {
    fontSize: 19,
  },

  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },

  statLabel: {
    marginTop: spacing.xs,
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },

  progressCard: {
    padding: spacing.xl,
    borderRadius: 20,
    backgroundColor: colors.surface,
    elevation: 2,
    marginBottom: spacing.lg,
  },

  progressTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xl,
  },

  progressItem: {
    marginBottom: 17,
  },

  progressItemLast: {
    marginBottom: 0,
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },

  progressLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },

  progressValue: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  progressTrack: {
    height: 9,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
    backgroundColor: '#2563EB',
  },

  primaryButton: {
    width: '100%',
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },

  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },

  emptyCard: {
    padding: 25,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    elevation: 2,
    marginBottom: 28,
  },

  emptyIcon: {
    fontSize: 42,
    marginBottom: spacing.md,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.text,
  },

  emptyText: {
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
  },

  recentCard: {
    borderRadius: 20,
    backgroundColor: colors.surface,
    paddingHorizontal: 18,
    elevation: 2,
    marginBottom: spacing.lg,
  },

  recentItem: {
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF0F4',
  },

  lastRecentItem: {
    borderBottomWidth: 0,
  },

  recentDate: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },

  recentDateText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
  },

  todayLabel: {
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: '#E8F0FE',
    fontSize: 10,
    fontWeight: '800',
    color: '#2563EB',
  },

  recentStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  recentStat: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },

  noRecentCard: {
    padding: 22,
    borderRadius: 20,
    backgroundColor: colors.surface,
    marginBottom: spacing.lg,
    alignItems: 'center',
  },

  noRecentText: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  secondaryButton: {
    minHeight: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2563EB',
  },
});