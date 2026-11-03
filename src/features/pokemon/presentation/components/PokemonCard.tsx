import type { PokemonSummary } from '../../domain/pokemon.types';
import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { PokemonArtwork } from './PokemonArtwork';
import { displayName, pokemonNumber } from '../pokemon.constants';
import { styles } from './PokemonCard.styles';

export type PokemonCardProps = {
  pokemon: PokemonSummary;
  onPress: (id: number) => void;
};

export const PokemonCard = memo(function PokemonCard({
  pokemon,
  onPress,
}: PokemonCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Ver detalle de ${displayName(pokemon.name)}, número ${pokemon.id}`}
      onPress={() => onPress(pokemon.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.top}>
        <Text style={styles.number}>{pokemonNumber(pokemon.id)}</Text>
        <View style={styles.arrow}>
          <Text style={styles.arrowText}>↗</Text>
        </View>
      </View>
      <View style={styles.art}>
        <View style={styles.orbit} />
        <PokemonArtwork
          key={pokemon.id}
          uri={pokemon.imageUrl}
          name={pokemon.name}
        />
      </View>
      <View style={styles.bottom}>
        <Text numberOfLines={1} style={styles.name}>
          {displayName(pokemon.name)}
        </Text>
      </View>
      <Text style={styles.caption}>VER POKÉMON</Text>
    </Pressable>
  );
});
