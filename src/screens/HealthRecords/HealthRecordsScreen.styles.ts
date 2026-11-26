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
    padding: spacing.xxl,
    paddingBottom: 110,
  },

  // Header

  backButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
  },

  backButton: {
    fontSize: 30,
    lineHeight: 30,
    color: '#2563EB',
    fontWeight: '300',
  },

  backButtonText: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: '600',
    color: '#2563EB',
  },

  header: {
    marginTop: spacing.xl,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.text,
  },

  subtitle: {
    marginTop: 7,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },

  // Search

  searchCard: {
    marginTop: spacing.xxl,
    padding: 18,
    borderRadius: 18,
    backgroundColor: colors.surface,
    elevation: 3,
  },

  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  searchTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },

  searchHint: {
    marginTop: 3,
    fontSize: 12,
    color: colors.textSecondary,
  },

  clearButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  clearButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563EB',
  },

  searchInput: {
    height: 48,
    marginTop: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    color: colors.text,
    fontSize: 15,
  },

  searchExample: {
    marginTop: 7,
    fontSize: 11,
    color: '#9CA3AF',
  },

  // Results

  recordsContainer: {
    marginTop: spacing.xxl,
  },

  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },

  resultCount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4B5563',
  },

  filteredText: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    color: '#2563EB',
    fontSize: 11,
    fontWeight: '700',
  },

  // Record Card

  recordCard: {
    marginBottom: spacing.lg,
    padding: 18,
    borderRadius: 20,
    backgroundColor: colors.surface,
    elevation: 3,
  },

  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  dateSection: {
    flex: 1,
  },

  dateLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  dateText: {
    marginTop: spacing.xs,
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },

  dateSubtext: {
    marginTop: 3,
    fontSize: 12,
    color: '#9CA3AF',
  },

  recordBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
  },

  recordBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563EB',
  },

  // Statistics

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },

  statIcon: {
    fontSize: 18,
  },

  statValue: {
    marginTop: 7,
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
  },

  statLabel: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '500',
    color: colors.textSecondary,
  },

  divider: {
    width: 1,
    height: 52,
    backgroundColor: '#E5E7EB',
  },

  // Actions

  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: spacing.lg,
  },

  editButton: {
    flex: 1,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#2563EB',
    backgroundColor: colors.surface,
  },

  editButtonIcon: {
    marginRight: 6,
    fontSize: 16,
    color: '#2563EB',
  },

  editButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563EB',
  },

  deleteButton: {
    flex: 1,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: '#FEF2F2',
  },

  deleteButtonIcon: {
    marginRight: 5,
    fontSize: 14,
  },

  deleteButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.danger,
  },

  // Empty State

  emptyCard: {
    marginTop: spacing.xxl,
    padding: 30,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    elevation: 3,
  },

  emptyIconContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
  },

  emptyIcon: {
    fontSize: 32,
  },

  emptyTitle: {
    marginTop: spacing.lg,
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },

  emptyText: {
    marginTop: spacing.sm,
    maxWidth: 290,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  primaryButton: {
    marginTop: 22,
    paddingHorizontal: 26,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: '#2563EB',
  },

  primaryButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
  },

  // Floating Button

  floatingButton: {
    position: 'absolute',
    right: spacing.xxl,
    bottom: spacing.xxl,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 7,
  },

  floatingButtonText: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '400',
    lineHeight: 32,
  },
});