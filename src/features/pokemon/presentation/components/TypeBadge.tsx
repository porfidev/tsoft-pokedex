import { Text, View } from 'react-native';
import { typeColors } from '../pokemon.constants';
import { badgeStyle, labelStyle, styles } from './TypeBadge.styles';

export type TypeBadgeProps = { type: string };

export function TypeBadge({ type }: TypeBadgeProps) {
  const palette = typeColors[type] ?? typeColors.normal;
  return (
    <View style={[styles.badge, badgeStyle(palette.background)]}>
      <Text style={[styles.label, labelStyle(palette.foreground)]}>
        {palette.label}
      </Text>
    </View>
  );
}
