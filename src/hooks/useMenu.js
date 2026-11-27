import { useCallback, useEffect, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { fetchMenu, prefetchMenuImages } from '../api/menuApi';
import { countMenuItems, getMenuItems, saveMenuItems } from '../database/menuDatabase';
import { useDebounce } from './useDebounce';

// Fetches from the server only when the database is empty; otherwise reads SQLite only.
export function useMenu() {
  const db = useSQLiteContext();

  const [items, setItems] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [isDataReady, setIsDataReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const debouncedQuery = useDebounce(query, 400);

  const loadMenu = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const count = await countMenuItems(db);
      if (count === 0) {
        const remoteItems = await fetchMenu();
        await saveMenuItems(db, remoteItems);
      }
      const fullMenu = await getMenuItems(db);
      setAllItems(fullMenu);
      prefetchMenuImages(fullMenu);
      setIsDataReady(true);
    } catch (e) {
      setError(e.message ?? 'Something went wrong');
      setIsLoading(false);
    }
  }, [db]);

  useEffect(() => {
    loadMenu();
  }, [loadMenu]);

  useEffect(() => {
    if (!isDataReady) return undefined;

    let isCancelled = false;
    getMenuItems(db, { query: debouncedQuery, categories })
      .then((rows) => {
        if (!isCancelled) setItems(rows);
      })
      .catch((e) => {
        if (!isCancelled) setError(e.message);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [db, isDataReady, debouncedQuery, categories]);

  const toggleCategory = useCallback((category) => {
    setCategories((current) =>
      current.includes(category)
        ? current.filter((c) => c !== category)
        : [...current, category],
    );
  }, []);

  return {
    items,
    allItems,
    isLoading,
    error,
    retry: loadMenu,
    query,
    setQuery,
    categories,
    toggleCategory,
  };
}
