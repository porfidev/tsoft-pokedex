import type { PokemonRepository } from '../domain/pokemon.repository';
import type {
  DataResult,
  PokemonSummary,
  RequestOptions,
} from '../domain/pokemon.types';
import type { HttpClient } from '../../../shared/network/http.types';
import type { createCache } from '../../../shared/storage/createCache';
import { AppError } from '../../../shared/errors/AppError';
import {
  isPageDto,
  isPokemonDto,
  mapPokemon,
  mapPokemonPage,
} from './pokemon.mappers';

const FRESH_TIME = 24 * 60 * 60 * 1000;
export function createPokemonRepository(
  http: HttpClient,
  cache: ReturnType<typeof createCache>,
): PokemonRepository {
  async function resource<TDto, T>(
    key: string,
    path: string,
    validate: (value: unknown) => value is TDto,
    map: (dto: TDto) => T,
    options: RequestOptions = {},
  ): Promise<DataResult<T>> {
    const entry = await cache.get(key);
    const cached =
      entry && validate(entry.value)
        ? { ...entry, value: entry.value }
        : undefined;
    const fresh = cached && Date.now() - cached.savedAt < FRESH_TIME;
    if (cached && fresh && !options.refresh) {
      return {
        data: map(cached.value),
        source: 'cache',
        stale: false,
        savedAt: cached.savedAt,
      };
    }
    try {
      const response = await http.get(path, options.signal);
      if (!validate(response))
        throw new AppError(
          'Los datos recibidos no tienen el formato esperado.',
          'response',
        );
      const data = map(response);
      const saved = await cache.set(key, response);
      return { data, source: 'network', stale: false, savedAt: saved.savedAt };
    } catch (error) {
      if (options.signal?.aborted) throw error;
      if (
        cached &&
        error instanceof AppError &&
        (error.code === 'network' || error.code === 'timeout')
      ) {
        return {
          data: map(cached.value),
          source: 'cache',
          stale: true,
          savedAt: cached.savedAt,
        };
      }
      throw error;
    }
  }
  return {
    async search(query, options = {}) {
      const items: PokemonSummary[] = [];
      let offset = 0;
      // REST has no partial-name filter. Fetch the live catalog instead of
      // searching the pages stored on the device, without fetching each detail.
      while (true) {
        const response = await http.get(
          `pokemon?limit=2000&offset=${offset}`,
          options.signal,
        );
        if (!isPageDto(response))
          throw new AppError(
            'Los datos recibidos no tienen el formato esperado.',
            'response',
          );
        const page = mapPokemonPage(response, offset);
        await cache.set(`search-index:${offset}`, response);
        items.push(...page.items);
        if (page.nextOffset === null) break;
        if (page.nextOffset <= offset)
          throw new AppError(
            'La API devolvió una página inválida.',
            'response',
          );
        offset = page.nextOffset;
      }
      return items.filter((item) =>
        /^\d+$/.test(query)
          ? item.id === Number(query)
          : item.name.includes(query),
      );
    },
    getPage(offset, options) {
      return resource(
        `page:${offset}`,
        `pokemon?limit=20&offset=${offset}`,
        isPageDto,
        (dto) => mapPokemonPage(dto, offset),
        options,
      );
    },
    getDetail(id, options) {
      return resource(
        `pokemon:${id}`,
        `pokemon/${id}`,
        isPokemonDto,
        mapPokemon,
        options,
      );
    },
  };
}
