import type { Pokemon, PokemonPage } from '../domain/pokemon.types';
import type {
  NamedResourceDto,
  PokemonDto,
  PokemonPageDto,
} from './pokemon.dto.types';

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}
function isResource(value: unknown): value is NamedResourceDto {
  return (
    isObject(value) &&
    typeof value.name === 'string' &&
    typeof value.url === 'string'
  );
}
export function isPageDto(value: unknown): value is PokemonPageDto {
  return (
    isObject(value) &&
    isNumber(value.count) &&
    (value.next === null || typeof value.next === 'string') &&
    Array.isArray(value.results) &&
    value.results.every(
      (item) => isResource(item) && /\/pokemon\/[1-9]\d*\/?$/.test(item.url),
    )
  );
}
export function isPokemonDto(value: unknown): value is PokemonDto {
  return (
    isObject(value) &&
    isNumber(value.id) &&
    Number.isSafeInteger(value.id) &&
    value.id > 0 &&
    typeof value.name === 'string' &&
    isNumber(value.height) &&
    isNumber(value.weight) &&
    (value.base_experience === null || isNumber(value.base_experience)) &&
    Array.isArray(value.types) &&
    value.types.every(
      (item) => isObject(item) && isNumber(item.slot) && isResource(item.type),
    ) &&
    Array.isArray(value.abilities) &&
    value.abilities.every(
      (item) =>
        isObject(item) &&
        typeof item.is_hidden === 'boolean' &&
        isResource(item.ability),
    ) &&
    Array.isArray(value.stats) &&
    value.stats.every(
      (item) =>
        isObject(item) && isNumber(item.base_stat) && isResource(item.stat),
    )
  );
}
export function artworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}
export function mapPokemonPage(
  dto: PokemonPageDto,
  offset: number,
): PokemonPage {
  return {
    total: dto.count,
    nextOffset: dto.next === null ? null : offset + dto.results.length,
    items: dto.results.map((item) => {
      const match = /\/pokemon\/(\d+)\/?$/.exec(item.url);
      const id = Number(match?.[1]);
      if (!Number.isSafeInteger(id) || id < 1)
        throw new Error('La API devolvió un Pokémon inválido.');
      return { id, name: item.name, imageUrl: artworkUrl(id) };
    }),
  };
}
export function mapPokemon(dto: PokemonDto): Pokemon {
  return {
    id: dto.id,
    name: dto.name,
    imageUrl: artworkUrl(dto.id),
    types: [...dto.types]
      .sort((a, b) => a.slot - b.slot)
      .map((item) => item.type.name),
    abilities: dto.abilities.map((item) => ({
      name: item.ability.name,
      hidden: item.is_hidden,
    })),
    stats: dto.stats.map((item) => ({
      name: item.stat.name,
      value: item.base_stat,
    })),
    height: dto.height / 10,
    weight: dto.weight / 10,
    baseExperience: dto.base_experience ?? 0,
  };
}
