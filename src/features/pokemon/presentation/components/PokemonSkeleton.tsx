import { View } from 'react-native';
import { styles } from './PokemonSkeleton.styles';

export function PokemonSkeleton() {
  return (
    <View
      style={styles.grid}
      accessibilityLabel="Cargando Pokémon"
      accessibilityRole="progressbar"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.number} />
          <View style={styles.circle} />
          <View style={styles.name} />
        </View>
      ))}
    </View>
  );
}
