'use client';

import { InfiniteMovieCarousel } from '@/components/movies/infinite-movie-carousel';
import {
  getPopularTvShows,
  getTopRatedTvShows,
  getTvShowsByGenre,
} from '@/lib/tmdb';
import { useEffect, useState } from 'react';
import type { MediaItem, PaginatedResponse } from '@/lib/types';
import Loading from '../loading';

interface CarouselData {
  title: string;
  items: MediaItem[];
  fetcher: (page: string) => Promise<PaginatedResponse<MediaItem>>;
}

export default function TvShowsPage() {
  const [carousels, setCarousels] = useState<CarouselData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      const [
        popularTvShows,
        topRatedTvShows,
        actionShows,
        comedyShows,
        dramaShows,
        scifiShows,
        realityShows,
      ] = await Promise.all([
        getPopularTvShows(),
        getTopRatedTvShows(),
        getTvShowsByGenre(10759),
        getTvShowsByGenre(35),
        getTvShowsByGenre(18),
        getTvShowsByGenre(10765),
        getTvShowsByGenre(10764),
      ]);

      const initialCarousels: CarouselData[] = [
        {
          title: 'Popular TV Shows',
          items: popularTvShows.results,
          fetcher: (page) => getPopularTvShows(page),
        },
        {
          title: 'Top Rated TV Shows',
          items: topRatedTvShows.results,
          fetcher: (page) => getTopRatedTvShows(page),
        },
        {
          title: 'Action & Adventure',
          items: actionShows.results,
          fetcher: (page) => getTvShowsByGenre(10759, page),
        },
        {
          title: 'Comedy',
          items: comedyShows.results,
          fetcher: (page) => getTvShowsByGenre(35, page),
        },
        {
          title: 'Drama',
          items: dramaShows.results,
          fetcher: (page) => getTvShowsByGenre(18, page),
        },
        {
          title: 'Sci-Fi & Fantasy',
          items: scifiShows.results,
          fetcher: (page) => getTvShowsByGenre(10765, page),
        },
        {
          title: 'Reality',
          items: realityShows.results,
          fetcher: (page) => getTvShowsByGenre(10764, page),
        },
      ].filter((carousel) => carousel.items.length > 0);

      setCarousels(initialCarousels);
      setLoading(false);
    };

    fetchInitialData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="flex flex-col space-y-12 py-12 container mx-auto px-4 md:px-6 mt-16">
      <h1 className="text-3xl md:text-5xl font-headline font-bold">
        TV Shows
      </h1>
      {carousels.map((carousel) => (
        <InfiniteMovieCarousel
          key={carousel.title}
          title={carousel.title}
          initialItems={carousel.items}
          fetcher={carousel.fetcher}
        />
      ))}
    </div>
  );
}
