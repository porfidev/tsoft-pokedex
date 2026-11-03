import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
export const styles = StyleSheet.create({
  container: {
    padding: 32,
    paddingVertical: 48,
    alignItems: 'center',
    gap: 14,
  },
  symbol: { fontSize: 44, color: colors.red },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.ink,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.muted,
    textAlign: 'center',
    maxWidth: 330,
  },
  button: {
    minHeight: 46,
    justifyContent: 'center',
    paddingHorizontal: 22,
    borderRadius: 24,
    backgroundColor: colors.ink,
  },
  buttonText: { color: colors.white, fontSize: 14, fontWeight: '600' },
});
