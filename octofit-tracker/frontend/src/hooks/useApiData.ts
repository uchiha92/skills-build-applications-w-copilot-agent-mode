import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

export type ApiDataState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export function useApiData<T>(path: string): ApiDataState<T> {
  const [state, setState] = useState<ApiDataState<T>>({ status: 'loading' });

  useEffect(() => {
    let current = true;
    setState({ status: 'loading' });
    void getJson<T>(path)
      .then((data) => {
        if (current) setState({ status: 'success', data });
      })
      .catch((error: unknown) => {
        if (current) {
          setState({
            status: 'error',
            message: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      });
    return () => {
      current = false;
    };
  }, [path]);

  return state;
}
