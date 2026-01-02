import { MovieCarousel } from '@/components/movies/movie-carousel';
import { getPopularTvShows, getTopRatedTvShows } from '@/lib/tmdb';

export default async function TvShowsPage() {
  const popularTvShows = await getPopularTvShows();
  const topRatedTvShows = await getTopRatedTvShows();

  const carousels = [
    { title: 'Popular TV Shows', items: popularTvShows.results },
    { title: 'Top Rated TV Shows', items: topRatedTvShows.results },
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
