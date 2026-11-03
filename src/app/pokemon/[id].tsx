import { useLocalSearchParams } from 'expo-router';
import { PokemonDetailScreen } from '@/features/pokemon/presentation/screens/PokemonDetailScreen';
import type { PokemonScreenParams } from '@/features/pokemon/presentation/pokemon.presentation.types';

function PokemonDetailRoute() {
  const { id } = useLocalSearchParams<PokemonScreenParams>();
  const value = Array.isArray(id) ? id[0] : id;
  return (
    <PokemonDetailScreen
      key={value}
      id={value && /^\d+$/.test(value) ? Number(value) : NaN}
    />
  );
}
export { PokemonDetailRoute as default };
