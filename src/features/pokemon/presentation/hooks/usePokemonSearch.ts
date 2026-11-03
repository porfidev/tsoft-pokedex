import { useEffect, useState } from 'react';
import { errorMessage } from '@/shared/errors/AppError';
import type { PokemonSummary } from '../../domain/pokemon.types';
import { pokemonUseCases } from '../../pokemon.dependencies';

export function usePokemonSearch(search: string) {
  const term = search.trim().toLowerCase();
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({
    term: '',
    attempt: 0,
    items: [] as PokemonSummary[],
    loading: false,
    error: null as string | null,
  });

  const current = state.term === term && state.attempt === attempt;
  if (!current) {
    setState({
      term,
      attempt,
      items: [],
      loading: Boolean(term),
      error: null,
    });
  }

  useEffect(() => {
    if (!term) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setState({ term, attempt, items: [], loading: true, error: null });
      try {
        const items = await pokemonUseCases.searchPokemon(term, {
          signal: controller.signal,
        });
        if (!controller.signal.aborted)
          setState({ term, attempt, items, loading: false, error: null });
      } catch (error) {
        if (!controller.signal.aborted)
          setState({
            term,
            attempt,
            items: [],
            loading: false,
            error: errorMessage(error),
          });
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term, attempt]);

  return {
    items: term && current ? state.items : [],
    loading: Boolean(term) && (!current || state.loading),
    error: term && current ? state.error : null,
    retry: () => setAttempt((previous) => previous + 1),
  };
}
