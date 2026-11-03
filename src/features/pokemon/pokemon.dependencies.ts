import { createHttpClient } from '@/shared/network/createHttpClient';
import { createCache } from '@/shared/storage/createCache';
import { deviceStorage } from '@/shared/storage/deviceStorage';
import { createPokemonRepository } from './data/createPokemonRepository';
import { createPokemonUseCases } from './domain/pokemon.useCases';

const cache = createCache(deviceStorage);
const http = createHttpClient('https://pokeapi.co/api/v2');
const repository = createPokemonRepository(http, cache);
export const pokemonUseCases = createPokemonUseCases(repository);
