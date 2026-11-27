import "server-only";

/**
 * Server-side client for the admin panel's /api/v1 — the same API the mobile app uses.
 * Set ADMIN_API_URL (the admin's public URL) and ADMIN_APP_KEY (the admin's APP_API_KEY).
 * The key only ever lives on this server; browsers talk to our server actions, never to the admin.
 */

export const adminConfigured = Boolean(process.env.ADMIN_API_URL && process.env.ADMIN_APP_KEY);

export class AdminApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

function url(path: string) {
  return `${(process.env.ADMIN_API_URL ?? "").replace(/\/$/, "")}/api/v1${path}`;
}

const headers = () => ({ "Content-Type": "application/json", "x-app-key": process.env.ADMIN_APP_KEY ?? "" });

/** GET with Next's data cache (default 5 minutes). Returns null when not configured or on failure. */
export async function adminGet<T>(path: string, revalidate = 300): Promise<T | null> {
  if (!adminConfigured) return null;
  try {
    const res = await fetch(url(path), { headers: headers(), next: { revalidate } });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

/** POST; throws AdminApiError with the admin's error message on failure. */
export async function adminPost<T>(path: string, body: unknown): Promise<T> {
  if (!adminConfigured) throw new AdminApiError("Online booking isn't set up yet", 503);
  let res: Response;
  try {
    res = await fetch(url(path), { method: "POST", headers: headers(), body: JSON.stringify(body), cache: "no-store" });
  } catch {
    throw new AdminApiError("We couldn't reach our server. Please try again in a minute.", 502);
  }
  const data = (await res.json().catch(() => null)) as { error?: string } | null;
  if (!res.ok) throw new AdminApiError(data?.error ?? `Request failed (${res.status})`, res.status);
  return data as T;
}
