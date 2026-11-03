import type { DataResult, Pokemon, PokemonPage } from '../domain/pokemon.types';

export type PokemonListState = {
  pages: DataResult<PokemonPage>[];
  loading: boolean;
  refreshing: boolean;
  loadingMore: boolean;
  error: string | null;
};
export type PokemonDetailState = {
  result: DataResult<Pokemon> | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
};
export type PokemonScreenParams = { id?: string | string[] };
