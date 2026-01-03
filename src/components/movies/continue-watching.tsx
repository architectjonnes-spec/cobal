'use client';

import { useState, useEffect } from 'react';
import type { MediaItem } from '@/lib/types';
import { MovieCarousel } from './movie-carousel';

const CONTINUE_WATCHING_KEY = 'continueWatching';

export function ContinueWatching() {
  const [items, setItems] = useState<MediaItem[]>([]);

  const loadItems = () => {
    try {
      const storedItems = localStorage.getItem(CONTINUE_WATCHING_KEY);
      if (storedItems) {
        setItems(JSON.parse(storedItems));
      } else {
        setItems([]);
      }
    } catch (error) {
      console.error(
        'Could not get continue watching list from local storage.',
        error
      );
      localStorage.removeItem(CONTINUE_WATCHING_KEY);
      setItems([]);
    }
  };

  useEffect(() => {
    loadItems();
    
    const handleStorageChange = () => {
        loadItems();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleRemove = (itemId: number) => {
    try {
      const updatedItems = items.filter((i) => i.id !== itemId);
      setItems(updatedItems);
      localStorage.setItem(CONTINUE_WATCHING_KEY, JSON.stringify(updatedItems));
    } catch (error) {
        console.error("Could not remove from continue watching list in local storage.", error);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <MovieCarousel
      title="Continue Watching"
      items={items}
      onRemoveItem={handleRemove}
    />
  );
}

export function addToContinueWatching(item: MediaItem) {
  try {
    const storedItems = localStorage.getItem(CONTINUE_WATCHING_KEY);
    let items: MediaItem[] = storedItems ? JSON.parse(storedItems) : [];

    // Remove the item if it already exists to move it to the front
    items = items.filter((i) => i.id !== item.id);

    // Add the new item to the beginning of the list
    items.unshift(item);

    // Limit the list to 10 items
    items = items.slice(0, 20);

    localStorage.setItem(CONTINUE_WATCHING_KEY, JSON.stringify(items));

    // Dispatch a storage event to notify other components (like the carousel)
    window.dispatchEvent(new Event('storage'));
  } catch (error) {
    console.error(
      'Could not add to continue watching list in local storage.',
      error
    );
  }
}
