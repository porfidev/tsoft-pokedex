export type PokemonSummary = {
  id: number;
  name: string;
  imageUrl: string;
};

export type PokemonStat = { name: string; value: number };

export type PokemonAbility = { name: string; hidden: boolean };

export type Pokemon = PokemonSummary & {
  types: string[];
  abilities: PokemonAbility[];
  stats: PokemonStat[];
  height: number;
  weight: number;
  baseExperience: number;
};

export type PokemonPage = {
  items: PokemonSummary[];
  total: number;
  nextOffset: number | null;
};

export type DataResult<T> = {
  data: T;
  source: 'network' | 'cache';
  stale: boolean;
  savedAt: number;
};

export type RequestOptions = { signal?: AbortSignal; refresh?: boolean };
