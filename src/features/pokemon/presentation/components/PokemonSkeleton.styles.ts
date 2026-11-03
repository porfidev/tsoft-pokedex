import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
export const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    height: 224,
    justifyContent: 'space-between',
  },
  number: {
    height: 10,
    width: 40,
    borderRadius: 5,
    backgroundColor: colors.subtle,
  },
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.subtle,
    alignSelf: 'center',
  },
  name: {
    height: 16,
    width: '70%',
    borderRadius: 8,
    backgroundColor: colors.subtle,
  },
});
