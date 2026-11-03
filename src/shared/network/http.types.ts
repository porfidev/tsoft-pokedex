export interface HttpClient {
  get(path: string, signal?: AbortSignal): Promise<unknown>;
}
