export class AppError extends Error {
  constructor(
    message: string,
    readonly code: 'network' | 'not-found' | 'response' | 'timeout',
  ) {
    super(message);
    this.name = 'AppError';
  }
}
export function errorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Algo salió mal. Inténtalo de nuevo.';
}
