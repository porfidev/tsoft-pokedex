import type { PokemonStat } from '../../domain/pokemon.types';
import { Text, View } from 'react-native';
import { statLabels } from '../pokemon.constants';
import { fillStyle, styles } from './StatBar.styles';

export type StatBarProps = { stat: PokemonStat };

export function StatBar({ stat }: StatBarProps) {
  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`${statLabels[stat.name] ?? stat.name}: ${stat.value}`}
    >
      <Text style={styles.label}>{statLabels[stat.name] ?? stat.name}</Text>
      <Text style={styles.value}>{stat.value}</Text>
      <View style={styles.track}>
        <View style={[styles.fill, fillStyle(stat.value)]} />
      </View>
    </View>
  );
}
