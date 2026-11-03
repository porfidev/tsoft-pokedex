import { StyleSheet } from 'react-native';
import type { ViewStyle } from 'react-native';
import { colors } from '@/shared/theme/colors';
export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 9,
  },
  label: { width: 88, color: colors.muted, fontSize: 12 },
  value: {
    width: 30,
    color: colors.ink,
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'right',
  },
  track: {
    height: 7,
    backgroundColor: colors.subtle,
    borderRadius: 4,
    flex: 1,
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: colors.green, borderRadius: 4 },
});
export function fillStyle(value: number): ViewStyle {
  return { width: `${Math.min(100, Math.max(0, (value / 255) * 100))}%` };
}
