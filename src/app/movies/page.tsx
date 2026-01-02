import { MovieCarousel } from '@/components/movies/movie-carousel';
import {
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getMoviesByGenre,
} from '@/lib/tmdb';

export default async function MoviesPage() {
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

  const carousels = [
    { title: 'Popular Movies', items: popularMovies.results },
    { title: 'Top Rated Movies', items: topRatedMovies.results },
    { title: 'Upcoming Movies', items: upcomingMovies.results },
    { title: 'Action', items: actionMovies.results },
    { title: 'Adventure', items: adventureMovies.results },
    { title: 'Comedy', items: comedyMovies.results },
    { title: 'Horror', items: horrorMovies.results },
    { title: 'Romance', items: romanceMovies.results },
    { title: 'Sci-Fi', items: scifiMovies.results },
    { title: 'Thrillers', items: thrillerMovies.results },
    { title: 'Animation', items: animationMovies.results },
    { title: 'Documentaries', items: documentaryMovies.results },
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
