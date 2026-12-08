/**
 * Mock todos API.
 *
 * The data is a static JSON file served by the dev server from
 * public/api/todos.json, fetched over HTTP exactly like a real REST endpoint.
 * To use a real backend, change TODOS_URL — nothing else in the app changes.
 */
export const TODOS_URL = `${process.env.PUBLIC_URL || ''}/api/todos.json`;

const SIMULATED_LATENCY_MS = 400;

export async function fetchTodosFromApi({ signal, latency = SIMULATED_LATENCY_MS } = {}) {
  if (latency) await new Promise((resolve) => setTimeout(resolve, latency));

  const response = await fetch(TODOS_URL, { signal });
  if (!response.ok) {
    throw new Error(`Could not load todos (HTTP ${response.status}).`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response from the todos API.');
  }
  return data;
}
