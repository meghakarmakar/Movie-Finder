import { TMDB_BASE_URL } from "@/constants/api";

type RequestConfig = {
  signal?: AbortSignal;
  params?: Record<string, string | number | undefined>;
};

export function createTmdbClient() {
  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  async function request<T>(path: string, config: RequestConfig = {}): Promise<T> {
    if (!apiKey) {
      throw new Error("Missing TMDB API key. Set NEXT_PUBLIC_TMDB_API_KEY.");
    }

    const url = new URL(`${TMDB_BASE_URL}${path}`);

    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("language", "en-US");

    Object.entries(config.params ?? {}).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });

    const response = await fetch(url.toString(), {
      signal: config.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Unable to load movies. Please try again.");
    }

    return (await response.json()) as T;
  }

  return { request };
}