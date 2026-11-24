function readEnv(name: string): string | undefined {
  return process.env[name];
}

/** Runtime base URL for FastAPI. Vercel injects API_URL via the web → api binding. */
function apiBase(): string {
  const configured =
    readEnv('API_URL') || readEnv('NEXT_PUBLIC_API_URL') || 'http://localhost:8000';
  return configured.endsWith('/') ? configured : `${configured}/`;
}

export function apiUrl(path: string, params?: Record<string, string>): URL {
  const url = new URL(path.replace(/^\//, ''), apiBase());
  if (params) {
    Object.entries(params).forEach(([key, value]) => value && url.searchParams.set(key, value));
  }
  return url;
}

export async function fetchApi<T>(path: string, params?: Record<string, string>): Promise<T> {
  const url = apiUrl(path, params);
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json();
}

export function coverageBanner(status: string, lastUpdated?: string) {
  return { data_status: status, last_updated: lastUpdated };
}
