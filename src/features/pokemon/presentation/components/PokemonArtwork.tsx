import { useState } from 'react';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import { styles } from './PokemonArtwork.styles';

export type PokemonArtworkProps = {
  uri: string;
  name: string;
  large?: boolean;
};

export function PokemonArtwork({
  uri,
  name,
  large = false,
}: PokemonArtworkProps) {
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  return (
    <View style={[styles.container, large && styles.large]}>
      {!failed ? (
        <Image
          accessibilityLabel={`Ilustración de ${name}`}
          source={{ uri }}
          resizeMode="contain"
          style={styles.image}
          onError={() => {
            setFailed(true);
            setLoading(false);
          }}
          onLoadEnd={() => setLoading(false)}
        />
      ) : (
        <View style={styles.fallback}>
          <Text style={styles.question}>?</Text>
          <Text style={styles.label}>Sin imagen</Text>
        </View>
      )}
      {loading && !failed ? (
        <ActivityIndicator
          style={styles.spinner}
          color="#697064"
          accessibilityLabel="Cargando imagen"
        />
      ) : null}
    </View>
  );
}
