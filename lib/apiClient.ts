export async function apiFetchClient<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const isServer = typeof window === 'undefined';

  if (isServer) {
    // Dynamically import to avoid client-side bundling issues with next/headers
    const { getSessionToken } = await import('@/app/actions/auth');
    const token = await getSessionToken();
    const apiBaseUrl = process.env.LARAVEL_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

    const headers = new Headers(options.headers);
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    if (!headers.has('Accept')) {
      headers.set('Accept', 'application/json');
    }
    if (options.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const url = `${apiBaseUrl}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(`API Client server fetch failed for ${endpoint}:`, response.status, errorText);
      throw new Error(`API fetch failed on server with status ${response.status}`);
    }

    return response.json();
  } else {
    // Client-side: route requests through the Next.js local API proxy
    const response = await fetch(`/api/proxy?endpoint=${encodeURIComponent(endpoint)}`, options);
    if (!response.ok) {
      throw new Error(`API fetch failed on client: ${response.statusText}`);
    }
    return response.json();
  }
}