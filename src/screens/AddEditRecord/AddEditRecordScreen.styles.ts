import {StyleSheet} from 'react-native';

import {colors} from '../../theme/colors';
import {spacing} from '../../theme/spacing';
import {typography} from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.xxl,
    paddingBottom: 40,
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
    color: colors.primary,
    fontWeight: '300',
  },

  backButtonText: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
  },

  header: {
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },

  title: {
    ...typography.title,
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

  // Form
  formCard: {
    padding: spacing.xl,
    borderRadius: 20,
    backgroundColor: colors.surface,
    elevation: 3,
  },

  fieldContainer: {
    marginBottom: 22,
  },

  label: {
    marginBottom: spacing.sm,
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },

  input: {
    height: 52,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 15,
  },

  dateInput: {
    height: 52,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dateInputText: {
    fontSize: 15,
    color: colors.text,
  },

  datePlaceholder: {
    fontSize: 15,
    color: colors.textLight,
  },

  calendarIcon: {
    fontSize: 19,
  },

  dateHint: {
    marginTop: 6,
    fontSize: 11,
    color: colors.textLight,
  },

  fieldHint: {
    marginTop: 6,
    fontSize: 11,
    color: colors.textLight,
  },

  inputWithUnit: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },

  unitInput: {
    flex: 1,
    height: 52,
    paddingHorizontal: 15,
    color: colors.text,
    fontSize: 15,
  },

  unitText: {
    paddingHorizontal: 15,
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
  },

  inputError: {
    borderColor: colors.danger,
  },

  errorText: {
    marginTop: 6,
    fontSize: 12,
    color: colors.danger,
  },

  // Buttons
  saveButton: {
    height: 52,
    marginTop: spacing.xs,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },

  saveButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },

  cancelButton: {
    height: 50,
    marginTop: spacing.sm + 2,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },

  cancelButtonText: {
    color: '#4B5563',
    fontSize: 14,
    fontWeight: '700',
  },

  // Information
  infoCard: {
    flexDirection: 'row',
    marginTop: 18,
    padding: spacing.lg,
    borderRadius: 16,
    backgroundColor: '#EFF6FF',
  },

  infoIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1E3A8A',
  },

  infoText: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    color: '#4B5563',
  },
});