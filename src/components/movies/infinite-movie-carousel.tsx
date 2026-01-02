'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { MediaItem, PaginatedResponse } from '@/lib/types';
import { MovieCard } from './movie-card';
import { Loader2 } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

interface InfiniteMovieCarouselProps {
  title: string;
  initialItems: MediaItem[];
  fetcher: (page: string) => Promise<PaginatedResponse<MediaItem>>;
}

export function InfiniteMovieCarousel({
  title,
  initialItems,
  fetcher,
}: InfiniteMovieCarouselProps) {
  const [items, setItems] = useState<MediaItem[]>(initialItems);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0,
    triggerOnce: false,
  });

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const data = await fetcher(String(page));
      setItems((prev) => [...prev, ...data.results]);
      setPage((prev) => prev + 1);
      setHasMore(data.page < data.total_pages);
    } catch (error) {
      console.error('Failed to fetch more items:', error);
      // Stop trying to fetch more if an error occurs
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [page, hasMore, loading, fetcher]);

  // Effect for fetching initial data for a given genre/filter
  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
    // This will trigger the loadMore function via the inView effect if the loader is visible.
    // We explicitly call it here to ensure it loads on first render.
    (async () => {
        setLoading(true);
        try {
          const data = await fetcher('1');
          setItems(data.results);
          setPage(2);
          setHasMore(data.page < data.total_pages);
        } catch (error) {
          console.error('Failed to fetch initial items:', error);
          setHasMore(false);
        } finally {
          setLoading(false);
        }
    })();
  }, [fetcher]);


  useEffect(() => {
    if (inView && hasMore && !loading) {
      loadMore();
    }
  }, [inView, hasMore, loading, loadMore]);


  return (
    <section>
      <h2 className="text-2xl font-headline font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {items.map((item) => (
          <MovieCard key={`${item.id}-${Math.random()}`} item={item} />
        ))}
      </div>

      <div ref={ref} className="flex justify-center items-center py-8">
        {hasMore && <Loader2 className="h-8 w-8 animate-spin text-primary" />}
      </div>
      
      {!loading && !hasMore && items.length === 0 && (
         <div className="text-center py-16">
            <h3 className="text-xl font-headline">No items found.</h3>
            <p className="text-muted-foreground">Try a different genre.</p>
         </div>
      )}
    </section>
  );
}