'use client';

import { InfiniteMovieCarousel } from '@/components/movies/infinite-movie-carousel';
import {
  getPopularMovies,
  getMoviesByGenre,
  getMovieGenres,
} from '@/lib/tmdb';
import { useEffect, useState } from 'react';
import type { MediaItem, Genre } from '@/lib/types';
import Loading from '../loading';
import { GenreFilter } from '@/components/movies/genre-filter';

export default function MoviesPage() {
  const [initialItems, setInitialItems] = useState<MediaItem[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      const [initialMovies, genresData] = await Promise.all([
        getPopularMovies(),
        getMovieGenres(),
      ]);
      setInitialItems(initialMovies.results);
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
      ? getMoviesByGenre(selectedGenre, page)
      : getPopularMovies(page);
  };
  
  const carouselTitle = selectedGenre
  ? genres.find((g) => g.id === selectedGenre)?.name || 'Movies'
  : 'Popular Movies';


  if (loading) {
    return <Loading />;
  }

  return (
    <div className="flex flex-col space-y-8 py-12 container mx-auto px-4 md:px-6 mt-16">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl md:text-5xl font-headline font-bold">Movies</h1>
        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onGenreChange={handleGenreChange}
          title="All Movie Genres"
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
