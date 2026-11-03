import { useCallback, useEffect, useRef, useState } from 'react';
import { errorMessage } from '@/shared/errors/AppError';
import { pokemonUseCases } from '../../pokemon.dependencies';
import type { PokemonDetailState } from '../pokemon.presentation.types';

export function usePokemonDetail(id: number) {
  const [state, setState] = useState<PokemonDetailState>({
    result: null,
    loading: true,
    refreshing: false,
    error: null,
  });
  const controller = useRef<AbortController | null>(null);
  const load = useCallback(
    async (refresh = false) => {
      controller.current?.abort();
      const current = new AbortController();
      controller.current = current;
      setState((previous) => ({
        ...previous,
        error: null,
        loading: !previous.result,
        refreshing: refresh,
      }));
      try {
        const result = await pokemonUseCases.getPokemon(id, {
          refresh,
          signal: current.signal,
        });
        if (!current.signal.aborted)
          setState({ result, loading: false, refreshing: false, error: null });
      } catch (error) {
        if (!current.signal.aborted)
          setState((previous) => ({
            ...previous,
            loading: false,
            refreshing: false,
            error: errorMessage(error),
          }));
      }
    },
    [id],
  );
  useEffect(() => {
    setState({ result: null, loading: true, refreshing: false, error: null });
    void load();
    return () => controller.current?.abort();
  }, [load]);
  return { ...state, refresh: () => void load(true) };
}
