'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { MediaItem, PaginatedResponse } from '@/lib/types';
import { MovieCard } from './movie-card';
import { Loader2 } from 'lucide-react';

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
  const [page, setPage] = useState(2);
  const [hasMore, setHasMore] = useState(initialItems.length > 0);
  const [loading, setLoading] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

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
    } finally {
      setLoading(false);
    }
  }, [page, hasMore, loading, fetcher]);

  const lastItemRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore, loadMore]
  );

  return (
    <section className="container mx-auto px-4 md:px-6">
      <h2 className="text-2xl font-headline font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {items.map((item, index) => {
          if (items.length === index + 1) {
            return (
              <div ref={lastItemRef} key={item.id}>
                <MovieCard item={item} />
              </div>
            );
          }
          return <MovieCard key={item.id} item={item} />;
        })}
      </div>
      {loading && (
        <div className="flex justify-center items-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}
      {!hasMore && items.length === 0 && (
         <p className="text-muted-foreground">No items found.</p>
      )}
    </section>
  );
}
