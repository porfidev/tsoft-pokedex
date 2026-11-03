import type {
  DataResult,
  Pokemon,
  PokemonPage,
  PokemonSummary,
  RequestOptions,
} from './pokemon.types';

export interface PokemonRepository {
  search(query: string, options?: RequestOptions): Promise<PokemonSummary[]>;
  getPage(
    offset: number,
    options?: RequestOptions,
  ): Promise<DataResult<PokemonPage>>;
  getDetail(id: number, options?: RequestOptions): Promise<DataResult<Pokemon>>;
}
