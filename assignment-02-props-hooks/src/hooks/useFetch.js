import { useCallback, useEffect, useState } from 'react';

/**
 * useFetch — fetches JSON from `url` when the component mounts (and whenever
 * `url` changes), exposing loading / error / data states.
 *
 * Lifecycle handled with useEffect:
 *  - Runs after the first render (≈ componentDidMount).
 *  - Re-runs when `url` or the internal reload key changes (≈ componentDidUpdate).
 *  - The cleanup function aborts the in-flight request when the component
 *    unmounts or before the effect re-runs (≈ componentWillUnmount). This
 *    prevents state updates on unmounted components and race conditions where
 *    an older, slower response overwrites a newer one.
 *
 * @param {string} url
 * @returns {{ data: any, loading: boolean, error: Error|null, refetch: () => void }}
 */
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const json = await response.json();
        setData(json);
      } catch (err) {
        // An aborted request is expected (unmount / refetch) — not an error to show.
        if (err.name !== 'AbortError') setError(err);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();

    return () => controller.abort();
  }, [url, reloadKey]);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  return { data, loading, error, refetch };
}
