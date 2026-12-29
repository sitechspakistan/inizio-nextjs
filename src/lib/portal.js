// The customer portal (membersarea.iniziosolutions.com). Server only: the key must never reach the browser.
// Set on the host, or in .env.local on your own computer:
//   PORTAL_API_URL  e.g. https://membersarea.iniziosolutions.com/api/v1
//   PORTAL_API_KEY  the same value as WEBSITE_API_KEY in the portal
const TIMEOUT = 20000;

export const portalReady = () => Boolean(process.env.PORTAL_API_URL && process.env.PORTAL_API_KEY);

/** Calls the portal. A thrown error has `status` when the portal answered, and none when it couldn't be reached. */
export async function portal(path, { headers, ...options } = {}) {
  const res = await fetch(`${process.env.PORTAL_API_URL}${path}`, {
    signal: AbortSignal.timeout(TIMEOUT),
    ...options,
    headers: { Accept: "application/json", "X-Api-Key": process.env.PORTAL_API_KEY, ...headers },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(body.message || `Portal error ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return body.data;
}

export const portalPost = (path, data) =>
  portal(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });

/** Agents for the "Care of" list, refreshed every 5 minutes. Empty when the portal can't be reached. */
export async function getAgents() {
  if (!portalReady()) return [];
  try {
    return await portal("/agents", { next: { revalidate: 300 } });
  } catch (error) {
    console.error("PORTAL AGENTS ERROR:", error);
    return [];
  }
}
