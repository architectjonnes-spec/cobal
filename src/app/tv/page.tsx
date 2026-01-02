import { MovieCarousel } from '@/components/movies/movie-carousel';
import { getPopularTvShows, getTopRatedTvShows, getTvShowsByGenre } from '@/lib/tmdb';

export default async function TvShowsPage() {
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
    getTvShowsByGenre(10759), // Action & Adventure
    getTvShowsByGenre(35), // Comedy
    getTvShowsByGenre(18), // Drama
    getTvShowsByGenre(10765), // Sci-Fi & Fantasy
    getTvShowsByGenre(10764), // Reality
  ]);

  const carousels = [
    { title: 'Popular TV Shows', items: popularTvShows.results },
    { title: 'Top Rated TV Shows', items: topRatedTvShows.results },
    { title: 'Action & Adventure', items: actionShows.results },
    { title: 'Comedy', items: comedyShows.results },
    { title: 'Drama', items: dramaShows.results },
    { title: 'Sci-Fi & Fantasy', items: scifiShows.results },
    { title: 'Reality', items: realityShows.results },
  ].filter(carousel => carousel.items.length > 0);

  return (
    <div className="flex flex-col space-y-12 py-12 container mx-auto px-4 md:px-6 mt-16">
       <h1 className="text-3xl md:text-5xl font-headline font-bold">TV Shows</h1>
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
