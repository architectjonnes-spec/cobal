'use client';

import { InfiniteMovieCarousel } from '@/components/movies/infinite-movie-carousel';
import {
  getPopularTvShows,
  getTvShowsByGenre,
  getTvShowGenres,
} from '@/lib/tmdb';
import { useEffect, useState } from 'react';
import type { MediaItem, Genre } from '@/lib/types';
import Loading from '../loading';
import { GenreFilter } from '@/components/movies/genre-filter';

export default function TvShowsPage() {
  const [initialItems, setInitialItems] = useState<MediaItem[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      const [initialShows, genresData] = await Promise.all([
        getPopularTvShows(),
        getTvShowGenres(),
      ]);
      setInitialItems(initialShows.results);
      setGenres(genresData.genres);
      setLoading(false);
    };

    fetchInitialData();
  }, []);

  const handleGenreChange = (genreId: number | null) => {
    setSelectedGenre(genreId);
  };

  const fetcher = (page: string) => {
    return selectedGenre
      ? getTvShowsByGenre(selectedGenre, page)
      : getPopularTvShows(page);
  };

  const carouselTitle = selectedGenre
    ? genres.find((g) => g.id === selectedGenre)?.name || 'TV Shows'
    : 'Popular TV Shows';

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="flex flex-col space-y-8 py-12 container mx-auto px-4 md:px-6 mt-16">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl md:text-5xl font-headline font-bold">TV Shows</h1>
        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onGenreChange={handleGenreChange}
          title="All TV Show Genres"
        />
      </div>
      <InfiniteMovieCarousel
        key={selectedGenre ? String(selectedGenre) : 'popular'}
        title={carouselTitle}
        initialItems={[]}
        fetcher={fetcher}
      />
    </div>
  );
}
