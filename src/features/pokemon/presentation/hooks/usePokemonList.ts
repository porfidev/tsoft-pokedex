import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { errorMessage } from '@/shared/errors/AppError';
import { pokemonUseCases } from '../../pokemon.dependencies';
import type { PokemonListState } from '../pokemon.presentation.types';

export function usePokemonList() {
  const [state, setState] = useState<PokemonListState>({
    pages: [],
    loading: true,
    refreshing: false,
    loadingMore: false,
    error: null,
  });
  const controller = useRef<AbortController | null>(null);
  const busy = useRef(false);
  const sequence = useRef(0);
  const lastRequest = useRef({ offset: 0, refresh: false });
  const load = useCallback(async (offset: number, refresh = false) => {
    if (busy.current && !refresh) return;
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    const request = ++sequence.current;
    busy.current = true;
    lastRequest.current = { offset, refresh };
    setState((previous) => ({
      ...previous,
      error: null,
      refreshing: refresh,
      loadingMore: offset > 0,
    }));
    try {
      const result = await pokemonUseCases.listPokemon(offset, {
        signal: current.signal,
        refresh,
      });
      if (!current.signal.aborted && request === sequence.current) {
        setState((previous) => ({
          ...previous,
          pages: offset === 0 ? [result] : [...previous.pages, result],
        }));
      }
    } catch (error) {
      if (!current.signal.aborted)
        setState((previous) => ({ ...previous, error: errorMessage(error) }));
    } finally {
      if (request === sequence.current) {
        busy.current = false;
        if (!current.signal.aborted)
          setState((previous) => ({
            ...previous,
            loading: false,
            refreshing: false,
            loadingMore: false,
          }));
      }
    }
  }, []);
  useEffect(() => {
    void load(0);
    return () => {
      controller.current?.abort();
      busy.current = false;
    };
  }, [load]);
  const items = useMemo(
    () => [
      ...new Map(
        state.pages
          .flatMap((page) => page.data.items)
          .map((item) => [item.id, item]),
      ).values(),
    ],
    [state.pages],
  );
  const lastPage = state.pages[state.pages.length - 1];
  return {
    ...state,
    items,
    total: lastPage?.data.total ?? 0,
    fromCache: state.pages.some((page) => page.source === 'cache'),
    stale: state.pages.some((page) => page.stale),
    hasMore: lastPage?.data.nextOffset != null,
    loadMore: () => {
      if (lastPage?.data.nextOffset != null)
        void load(lastPage.data.nextOffset);
    },
    refresh: () => void load(0, true),
    retry: () =>
      void load(lastRequest.current.offset, lastRequest.current.refresh),
  };
}
