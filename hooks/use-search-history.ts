"use client";

import { useEffect, useState } from "react";
import type { SearchHistoryItem } from "@/types/search";

const STORAGE_KEY = "visionfind-search-history";

export function useSearchHistory() {
  const [items, setItems] = useState<SearchHistoryItem[]>([]);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      setItems(JSON.parse(raw) as SearchHistoryItem[]);
    }
  }, []);

  const save = (next: SearchHistoryItem[]) => {
    setItems(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const addItem = (item: SearchHistoryItem) => {
    save([item, ...items].slice(0, 8));
  };

  const clear = () => save([]);

  return { items, addItem, clear };
}
