import { useEffect, useState } from 'react';
import { load, save } from './storage.js';

// useState that mirrors itself to localStorage under a stable key.
export function useLocalState(key, initial) {
  const [value, setValue] = useState(() => load(key, initial));

  useEffect(() => {
    save(key, value);
  }, [key, value]);

  return [value, setValue];
}
