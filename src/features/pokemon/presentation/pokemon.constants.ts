export const typeColors: Record<
  string,
  { background: string; foreground: string; label: string }
> = {
  grass: { background: '#E6F0DD', foreground: '#365D28', label: 'Planta' },
  fire: { background: '#FFE7DB', foreground: '#913B20', label: 'Fuego' },
  water: { background: '#E0ECFA', foreground: '#285C91', label: 'Agua' },
  bug: { background: '#ECF0D7', foreground: '#586529', label: 'Bicho' },
  normal: { background: '#EEEAE1', foreground: '#625C4E', label: 'Normal' },
  poison: { background: '#EEE1F3', foreground: '#79468E', label: 'Veneno' },
  electric: {
    background: '#FFF0BF',
    foreground: '#7A5B13',
    label: 'Eléctrico',
  },
  ground: { background: '#F2E5D3', foreground: '#7E5C31', label: 'Tierra' },
  fairy: { background: '#F8E1EB', foreground: '#93476B', label: 'Hada' },
  fighting: { background: '#F8DDDA', foreground: '#923D35', label: 'Lucha' },
  psychic: { background: '#F9DFE9', foreground: '#9F3B65', label: 'Psíquico' },
  rock: { background: '#EDE8D7', foreground: '#756637', label: 'Roca' },
  ghost: { background: '#E8E2F3', foreground: '#614D87', label: 'Fantasma' },
  ice: { background: '#DFF3F2', foreground: '#276967', label: 'Hielo' },
  dragon: { background: '#E5E2FC', foreground: '#55429B', label: 'Dragón' },
  dark: { background: '#E6E2E0', foreground: '#55483F', label: 'Siniestro' },
  steel: { background: '#E3E9EE', foreground: '#4A6070', label: 'Acero' },
  flying: { background: '#E7ECF8', foreground: '#516A9C', label: 'Volador' },
};
export const statLabels: Record<string, string> = {
  hp: 'PS',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'At. especial',
  'special-defense': 'Def. especial',
  speed: 'Velocidad',
};
export function displayName(name: string): string {
  return name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
export function pokemonNumber(id: number): string {
  return `#${String(id).padStart(3, '0')}`;
}
