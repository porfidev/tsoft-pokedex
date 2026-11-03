import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
export const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 20,
    padding: 16,
    minWidth: 0,
  },
  pressed: { opacity: 0.72, transform: [{ scale: 0.98 }] },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  number: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  dot: { color: '#CFD8C5', fontSize: 10 },
  art: {
    height: 138,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6,
  },
  orbit: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#F2F4ED',
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  name: {
    flex: 1,
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  arrow: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.paper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: { fontSize: 17, color: colors.ink },
  caption: {
    marginTop: 6,
    fontSize: 9,
    letterSpacing: 1.2,
    color: colors.muted,
    fontWeight: '600',
  },
});
