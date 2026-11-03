import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 138,
    alignItems: 'center',
    justifyContent: 'center',
  },
  large: { height: 260, maxWidth: 360, alignSelf: 'center' },
  image: { width: '100%', height: '100%' },
  spinner: { position: 'absolute' },
  fallback: { alignItems: 'center', gap: 4 },
  question: { fontSize: 56, color: '#B2BEA6', fontWeight: '700' },
  label: { fontSize: 12, color: colors.muted },
});
