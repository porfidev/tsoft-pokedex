import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';

export const styles = StyleSheet.create({
  masthead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 22,
    borderBottomColor: colors.line,
    borderBottomWidth: 1,
    gap: 12,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  ball: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: colors.red,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ballCenter: {
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.paper,
  },
  brandText: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2,
  },
  edition: {
    fontSize: 9,
    color: colors.muted,
    letterSpacing: 1,
    flexShrink: 1,
    textAlign: 'right',
  },
});
