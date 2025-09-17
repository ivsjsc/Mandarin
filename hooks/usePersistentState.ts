import { useState, useEffect, useCallback } from 'react';

// This hook now manages a single, consolidated state object in localStorage
// to be more efficient and easier to manage.

function usePersistentState<T>(key: 'ivsMandarinLearnersState', initialState: T): [T, (updater: (prevState: T) => T) => void] {
  const [state, setInternalState] = useState<T>(() => {
    try {
      const storageValue = window.localStorage.getItem(key);
      if (storageValue) {
        // Merge stored state with initial state to handle new properties
        return { ...initialState, ...JSON.parse(storageValue) };
      }
      return initialState;
    } catch (error) {
      console.error(`Error reading localStorage key “${key}”:`, error);
      return initialState;
    }
  });

  const setState = useCallback((updater: (prevState: T) => T) => {
    setInternalState(updater);
  }, []);


  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error(`Error setting localStorage key “${key}”:`, error);
    }
  }, [key, state]);

  return [state, setState];
}

export default usePersistentState;