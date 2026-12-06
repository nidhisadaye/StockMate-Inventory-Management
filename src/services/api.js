/**
 * Backend integration boundary. This module is intentionally not called by the
 * preview UI until a backend and its route contract are available.
 * Configure VITE_API_BASE_URL to the backend origin when one exists.
 */
const baseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '';
export const isApiConfigured = Boolean(baseUrl);

async function request(path, options = {}) {
  if (!baseUrl) throw new Error('Backend API is not configured.');
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(detail || `Request failed (${response.status}).`);
  }
  if (response.status === 204) return null;
  return response.json();
}

// Route names are provisional. Align them with the backend contract before use.
export const api = {
  list: table => request(`/api/${encodeURIComponent(table)}`),
  create: (table, record) => request(`/api/${encodeURIComponent(table)}`, { method: 'POST', body: JSON.stringify(record) }),
  update: (table, id, record) => request(`/api/${encodeURIComponent(table)}/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(record) }),
  remove: (table, id) => request(`/api/${encodeURIComponent(table)}/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};
