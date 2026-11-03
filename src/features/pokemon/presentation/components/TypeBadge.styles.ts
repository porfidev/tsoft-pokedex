import { StyleSheet } from 'react-native';
export const styles = StyleSheet.create({
  badge: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 },
  label: { fontSize: 12, fontWeight: '700' },
});
export function badgeStyle(backgroundColor: string) {
  return { backgroundColor };
}
export function labelStyle(color: string) {
  return { color };
}
