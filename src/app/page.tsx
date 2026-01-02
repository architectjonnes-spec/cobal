import { HeroBanner } from '@/components/movies/hero-banner';
import { MovieCarousel } from '@/components/movies/movie-carousel';
import {
  getMoviesByGenre,
  getPopularMovies,
  getPopularTvShows,
  getTopRatedMovies,
  getTrending,
} from '@/lib/tmdb';
import type { Movie, TVShow } from '@/lib/types';

export default async function Home() {
  const trending = await getTrending('all');
  const topRated = await getTopRatedMovies();
  const popularMovies = await getPopularMovies();
  const popularTvShows = await getPopularTvShows();

  // Genre IDs from TMDB
  const actionMovies = await getMoviesByGenre(28);
  const adventureMovies = await getMoviesByGenre(12);
  const comedyMovies = await getMoviesByGenre(35);
  const horrorMovies = await getMoviesByGenre(80);

  const heroMovie = topRated.results[Math.floor(Math.random() * topRated.results.length)];

  const displayedIds = new Set<number>();

  const addAndFilter = (items: (Movie | TVShow)[]) => {
    const uniqueItems = items.filter((item) => !displayedIds.has(item.id));
    uniqueItems.forEach((item) => displayedIds.add(item.id));
    return uniqueItems;
  };
  
  displayedIds.add(heroMovie.id);

  const carousels = [
    { title: 'Trending Now', items: addAndFilter(trending.results) },
    { title: 'Top Rated Movies', items: addAndFilter(topRated.results) },
    { title: 'Popular Movies', items: addAndFilter(popularMovies.results) },
    { title: 'Popular TV Shows', items: addAndFilter(popularTvShows.results) },
    { title: 'Action Movies', items: addAndFilter(actionMovies.results) },
    { title: 'Adventure Movies', items: addAndFilter(adventureMovies.results) },
    { title: 'Comedy Movies', items: addAndFilter(comedyMovies.results) },
    { title: 'Horror Movies', items: addAndFilter(horrorMovies.results) },
  ].filter(carousel => carousel.items.length > 0);

  return (
    <div className="flex flex-col">
      <HeroBanner item={heroMovie} />
      <div className="flex flex-col space-y-12 py-12">
        {carousels.map((carousel) => (
          <MovieCarousel
            key={carousel.title}
            title={carousel.title}
            items={carousel.items}
          />
        ))}
      </div>
    </div>
  );
}
