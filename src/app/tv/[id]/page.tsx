import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, Star, Film, Tv, Bookmark } from 'lucide-react';
import {
  getTvShowDetails,
  getTvShowCredits,
  getTvShowVideos,
  getRecommendedTvShows,
  getSimilarTvShows,
  getImageUrl,
} from '@/lib/tmdb';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MovieCarousel } from '@/components/movies/movie-carousel';
import { CastList } from '@/components/movies/cast-list';
import { notFound } from 'next/navigation';

export default async function TVShowDetailsPage({ params }: { params: { id: string } }) {
    const [show, credits, videos, similar, recommendations] = await Promise.all([
        getTvShowDetails(params.id),
        getTvShowCredits(params.id),
        getTvShowVideos(params.id),
        getSimilarTvShows(params.id),
        getRecommendedTvShows(params.id),
    ]).catch(() => {
        notFound();
    });

  if (!show) {
    notFound();
  }

  const trailer = videos.results.find((v) => v.type === 'Trailer' && v.site === 'YouTube');

  return (
    <div className="flex flex-col">
      <div className="relative h-[50vh] w-full">
        <Image
          src={getImageUrl(show.backdrop_path, 'original')}
          alt={show.name}
          fill
          className="object-cover object-top"
          priority
          data-ai-hint="tv show scene"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <div className="container -mt-32 md:-mt-48 z-10 mx-auto px-4 md:px-6 pb-12">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3 lg:w-1/4">
            <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={getImageUrl(show.poster_path)}
                alt={show.name}
                fill
                className="object-cover"
                data-ai-hint="tv show poster"
              />
            </div>
          </div>

          <div className="w-full md:w-2/3 lg:w-3/4 text-foreground pt-8 md:pt-16">
            <h1 className="text-3xl md:text-5xl font-headline font-bold">{show.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary fill-primary" />
                <span>{show.vote_average.toFixed(1)}/10</span>
              </div>
              <Separator orientation="vertical" className="h-5" />
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>{new Date(show.first_air_date).getFullYear()}</span>
              </div>
              <Separator orientation="vertical" className="h-5" />
               <div className="flex items-center gap-2">
                <Tv className="w-5 h-5 text-primary" />
                <span>{show.number_of_seasons} Seasons</span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {show.genres.map((genre) => (
                <Badge key={genre.id} variant="secondary">{genre.name}</Badge>
              ))}
            </div>

            <p className="mt-6 text-lg text-muted-foreground">{show.overview}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href={`/watch/tv/${show.id}/1/1`}>
                  <Film className="mr-2 h-5 w-5" /> Watch S1 E1
                </Link>
              </Button>
              {trailer && (
                <Button asChild variant="outline" size="lg">
                  <a href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noopener noreferrer">
                    Watch Trailer
                  </a>
                </Button>
              )}
              <Button variant="outline" size="lg">
                <Bookmark className="mr-2 h-5 w-5" /> Add to My List
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12">
            <CastList cast={credits.cast} />
        </div>
      </div>
      
      <div className="flex flex-col space-y-12 py-12">
        {similar.results.length > 0 && <MovieCarousel title="Similar Shows" items={similar.results} />}
        {recommendations.results.length > 0 && <MovieCarousel title="Recommended Shows" items={recommendations.results} />}
      </div>
    </div>
  );
}
