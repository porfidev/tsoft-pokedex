import { AppError } from '../errors/AppError';
import type { HttpClient } from './http.types';

export function createHttpClient(baseUrl: string): HttpClient {
  return {
    async get(path, signal) {
      const controller = new AbortController();
      const abort = () => controller.abort();
      if (signal?.aborted) abort();
      signal?.addEventListener('abort', abort, { once: true });
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, 12_000);
      try {
        const response = await fetch(`${baseUrl}/${path}`, {
          signal: controller.signal,
        });
        if (response.status === 404)
          throw new AppError('No encontramos ese Pokémon.', 'not-found');
        if (!response.ok)
          throw new AppError(
            'PokéAPI no está disponible. Inténtalo de nuevo.',
            'response',
          );
        try {
          return (await response.json()) as unknown;
        } catch {
          throw new AppError(
            'Recibimos una respuesta inválida de PokéAPI.',
            'response',
          );
        }
      } catch (error) {
        if (signal?.aborted) throw error;
        if (timedOut)
          throw new AppError(
            'La conexión tardó demasiado. Vuelve a intentar.',
            'timeout',
          );
        if (error instanceof AppError) throw error;
        throw new AppError(
          'No pudimos conectar. Revisa tu conexión a internet.',
          'network',
        );
      } finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', abort);
      }
    },
  };
}
