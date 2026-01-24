import { HeroBanner } from '@/components/movies/hero-banner';
import { MovieCarousel } from '@/components/movies/movie-carousel';
import {
  getMoviesByGenre,
  getPopularMovies,
  getPopularTvShows,
  getTopRatedMovies,
  getTopRatedTvShows,
  getTrending,
} from '@/lib/tmdb';
import type { Movie, TVShow, MediaItem } from '@/lib/types';
import { ContinueWatching } from '@/components/movies/continue-watching';

export default async function Home() {
  const [
    trending,
    topRatedMovies,
    popularMovies,
    popularTvShows,
    topRatedTvShows,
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
    getTrending('day'),
    getTopRatedMovies(),
    getPopularMovies(),
    getPopularTvShows(),
    getTopRatedTvShows(),
    getMoviesByGenre(28), // Action
    getMoviesByGenre(12), // Adventure
    getMoviesByGenre(35), // Comedy
    getMoviesByGenre(27), // Horror
    getMoviesByGenre(10749), // Romance
    getMoviesByGenre(878), // Science Fiction
    getMoviesByGenre(53), // Thriller
    getMoviesByGenre(16), // Animation
    getMoviesByGenre(99), // Documentary
  ]);

  const heroMovies = topRatedMovies.results.slice(0, 5); // Take top 5 for hero

  const displayedIds = new Set<number>(heroMovies.map(m => m.id));

  const addAndFilter = (items: MediaItem[]) => {
    const uniqueItems = items.filter(
      (item) =>
        (item.media_type === 'movie' || item.media_type === 'tv') &&
        !displayedIds.has(item.id) &&
        item.poster_path
    );
    uniqueItems.forEach((item) => displayedIds.add(item.id));
    return uniqueItems;
  };
  
  const carousels = [
    { title: 'Trending Now', items: addAndFilter(trending.results) },
    { title: 'Top Rated Movies', items: addAndFilter(topRatedMovies.results) },
    { title: 'Popular Movies', items: addAndFilter(popularMovies.results) },
    { title: 'Popular TV Shows', items: addAndFilter(popularTvShows.results) },
    { title: 'Top Rated TV Shows', items: addAndFilter(topRatedTvShows.results) },
    { title: 'Action', items: addAndFilter(actionMovies.results) },
    { title: 'Adventure', items: addAndFilter(adventureMovies.results) },
    { title: 'Comedy', items: addAndFilter(comedyMovies.results) },
    { title: 'Horror', items: addAndFilter(horrorMovies.results) },
    { title: 'Romance', items: addAndFilter(romanceMovies.results) },
    { title: 'Sci-Fi', items: addAndFilter(scifiMovies.results) },
    { title: 'Thrillers', items: addAndFilter(thrillerMovies.results) },
    { title: 'Animation', items: addAndFilter(animationMovies.results) },
    { title: 'Documentaries', items: addAndFilter(documentaryMovies.results) },
  ].filter(carousel => carousel.items.length > 0);

  return (
    <div className="flex flex-col">
      <HeroBanner items={heroMovies} />
      <div className="flex flex-col space-y-12 py-12">
        <ContinueWatching />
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
