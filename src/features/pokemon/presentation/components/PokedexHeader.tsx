import { Text, View } from 'react-native';
import { styles } from './PokedexHeader.styles';

export function PokedexHeader() {
  return (
    <View style={styles.masthead}>
      <View style={styles.brand}>
        <View style={styles.ball}>
          <View style={styles.ballCenter} />
        </View>
        <Text style={styles.brandText}>POKÉDEX</Text>
      </View>
      <Text style={styles.edition}>Prueba TSOFT</Text>
    </View>
  );
}
