import { useLocalSearchParams } from 'expo-router';
import { PokemonDetailScreen } from '@/features/pokemon/presentation/screens/PokemonDetailScreen';
import type { PokemonScreenParams } from '@/features/pokemon/presentation/pokemon.presentation.types';

function PokemonDetailRoute() {
  const { id } = useLocalSearchParams<PokemonScreenParams>();
  return (
    <PokemonDetailScreen
      key={id}
      id={id && /^\d+$/.test(id) ? Number(id) : NaN}
    />
  );
}
export { PokemonDetailRoute as default };
