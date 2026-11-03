export type NamedResourceDto = { name: string; url: string };

export type PokemonPageDto = {
  count: number;
  next: string | null;
  results: NamedResourceDto[];
};

export type PokemonDto = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number | null;
  types: { slot: number; type: NamedResourceDto }[];
  abilities: { is_hidden: boolean; ability: NamedResourceDto }[];
  stats: { base_stat: number; stat: NamedResourceDto }[];
};
