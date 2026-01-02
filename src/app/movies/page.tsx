import { MovieCarousel } from '@/components/movies/movie-carousel';
import {
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from '@/lib/tmdb';

export default async function MoviesPage() {
  const popularMovies = await getPopularMovies();
  const topRatedMovies = await getTopRatedMovies();
  const upcomingMovies = await getUpcomingMovies();

  const carousels = [
    { title: 'Popular Movies', items: popularMovies.results },
    { title: 'Top Rated Movies', items: topRatedMovies.results },
    { title: 'Upcoming Movies', items: upcomingMovies.results },
  ].filter((carousel) => carousel.items.length > 0);

  return (
    <div className="flex flex-col space-y-12 py-12 container mx-auto px-4 md:px-6 mt-16">
      <h1 className="text-3xl md:text-5xl font-headline font-bold">Movies</h1>
      {carousels.map((carousel) => (
        <MovieCarousel
          key={carousel.title}
          title={carousel.title}
          items={carousel.items}
        />
      ))}
    </div>
  );
}
