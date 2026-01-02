'use client';

import { InfiniteMovieCarousel } from '@/components/movies/infinite-movie-carousel';
import {
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getMoviesByGenre,
} from '@/lib/tmdb';
import { useEffect, useState } from 'react';
import type { MediaItem, PaginatedResponse } from '@/lib/types';
import Loading from '../loading';

interface CarouselData {
  title: string;
  items: MediaItem[];
  fetcher: (page: string) => Promise<PaginatedResponse<MediaItem>>;
}

export default function MoviesPage() {
  const [carousels, setCarousels] = useState<CarouselData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      const [
        popularMovies,
        topRatedMovies,
        upcomingMovies,
        actionMovies,
        adventureMovies,
        comedyMovies,
        horrorMovies,
        romanceMovies,
        scifiMovies,
        thrillerMovies,
        animationMovies,
        documentaryMovies,
      ] = await Promise.all([
        getPopularMovies(),
        getTopRatedMovies(),
        getUpcomingMovies(),
        getMoviesByGenre(28),
        getMoviesByGenre(12),
        getMoviesByGenre(35),
        getMoviesByGenre(27),
        getMoviesByGenre(10749),
        getMoviesByGenre(878),
        getMoviesByGenre(53),
        getMoviesByGenre(16),
        getMoviesByGenre(99),
      ]);

      const initialCarousels: CarouselData[] = [
        {
          title: 'Popular Movies',
          items: popularMovies.results,
          fetcher: (page) => getPopularMovies(page),
        },
        {
          title: 'Top Rated Movies',
          items: topRatedMovies.results,
          fetcher: (page) => getTopRatedMovies(page),
        },
        {
          title: 'Upcoming Movies',
          items: upcomingMovies.results,
          fetcher: (page) => getUpcomingMovies(page),
        },
        {
          title: 'Action',
          items: actionMovies.results,
          fetcher: (page) => getMoviesByGenre(28, page),
        },
        {
          title: 'Adventure',
          items: adventureMovies.results,
          fetcher: (page) => getMoviesByGenre(12, page),
        },
        {
          title: 'Comedy',
          items: comedyMovies.results,
          fetcher: (page) => getMoviesByGenre(35, page),
        },
        {
          title: 'Horror',
          items: horrorMovies.results,
          fetcher: (page) => getMoviesByGenre(27, page),
        },
        {
          title: 'Romance',
          items: romanceMovies.results,
          fetcher: (page) => getMoviesByGenre(10749, page),
        },
        {
          title: 'Sci-Fi',
          items: scifiMovies.results,
          fetcher: (page) => getMoviesByGenre(878, page),
        },
        {
          title: 'Thrillers',
          items: thrillerMovies.results,
          fetcher: (page) => getMoviesByGenre(53, page),
        },
        {
          title: 'Animation',
          items: animationMovies.results,
          fetcher: (page) => getMoviesByGenre(16, page),
        },
        {
          title: 'Documentaries',
          items: documentaryMovies.results,
          fetcher: (page) => getMoviesByGenre(99, page),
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
      <h1 className="text-3xl md:text-5xl font-headline font-bold">Movies</h1>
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
