import type { PokemonRepository } from './pokemon.repository';
import type { RequestOptions } from './pokemon.types';

export function createPokemonUseCases(repository: PokemonRepository) {
  return {
    searchPokemon(query: string, options?: RequestOptions) {
      const normalized = query.trim().toLowerCase();
      if (!normalized) return Promise.resolve([]);
      return repository.search(normalized, options);
    },
    listPokemon(offset = 0, options?: RequestOptions) {
      if (!Number.isInteger(offset) || offset < 0) {
        throw new Error('La página solicitada no es válida.');
      }
      return repository.getPage(offset, options);
    },
    getPokemon(id: number, options?: RequestOptions) {
      if (!Number.isSafeInteger(id) || id < 1) {
        throw new Error('El identificador del Pokémon no es válido.');
      }
      return repository.getDetail(id, options);
    },
  };
}
