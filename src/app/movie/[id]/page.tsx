
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Calendar, Clock, Star, Bookmark } from 'lucide-react';
import {
  getMovieDetails,
  getMovieCredits,
  getMovieVideos,
  getRecommendedMovies,
  getSimilarMovies,
  getImageUrl,
} from '@/lib/tmdb';
import type {
  Movie,
  Credits,
  VideoResponse,
  PaginatedResponse,
} from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MovieCarousel } from '@/components/movies/movie-carousel';
import { CastList } from '@/components/movies/cast-list';
import Loading from '@/app/loading';
import { notFound, useParams } from 'next/navigation';
import { VideoPlayer } from '@/components/movies/video-player';
import { addToContinueWatching } from '@/components/movies/continue-watching';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


type MovieDetailsData = {
  movie: Movie;
  credits: Credits;
  videos: VideoResponse;
  similar: PaginatedResponse<Movie>;
  recommendations: PaginatedResponse<Movie>;
};

// Helper to extract ID from slug
function getIdFromSlug(slug: string): string | null {
    if (!slug) return null;
    const match = slug.match(/-(\d+)$/);
    if (match) return match[1];
    if (!isNaN(Number(slug))) return slug;
    return null;
}

export default function MovieDetailsPage() {
  const params = useParams();
  const slug = Array.isArray(params.id) ? params.id[0] : params.id;
  const [id, setId] = useState<string | null>(() => getIdFromSlug(slug));
  const [data, setData] = useState<MovieDetailsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const newId = getIdFromSlug(slug);
    setId(newId);
  }, [slug]);

  useEffect(() => {
    async function fetchData() {
      if (!id) {
        if (slug) notFound();
        return;
      };
      try {
        setLoading(true);
        const [movie, credits, videos, similar, recommendations] =
          await Promise.all([
            getMovieDetails(id),
            getMovieCredits(id),
            getMovieVideos(id),
            getSimilarMovies(id),
            getRecommendedMovies(id),
          ]);
        if (!movie) {
          notFound();
        } else {
          addToContinueWatching(movie);
        }
        setData({ movie, credits, videos, similar, recommendations });
      } catch (error) {
        console.error('Failed to fetch movie details:', error);
        notFound();
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id, slug]);

  if (loading) {
    return <Loading />;
  }

  if (!data) {
    return null;
  }

  const { movie, credits, videos, similar, recommendations } = data;
  const trailer = videos.results.find(
    (v) => v.type === 'Trailer' && v.site === 'YouTube'
  );
  
  const vidsrcUrl = `https://vidsrc.to/embed/movie/${movie.id}`;
  const embed2Url = `https://www.2embed.cc/embed/${movie.id}`;

  return (
    <>
      <div className="flex flex-col">
        <div className="relative h-[50vh] w-full">
          <Image
            src={getImageUrl(movie.backdrop_path, 'original')}
            alt={movie.title}
            fill
            className="object-cover object-top"
            priority
            data-ai-hint="movie scene"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        </div>

        <div className="container -mt-32 md:-mt-48 z-10 mx-auto px-4 md:px-6 pb-12">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-1/3 lg:w-1/4">
              <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={getImageUrl(movie.poster_path)}
                  alt={movie.title}
                  fill
                  className="object-cover"
                  data-ai-hint="movie poster"
                />
              </div>
            </div>

            <div className="w-full md:w-2/3 lg:w-3/4 text-foreground pt-8 md:pt-16">
              <h1 className="text-3xl md:text-5xl font-headline font-bold">
                {movie.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary fill-primary" />
                  <span>{movie.vote_average.toFixed(1)}/10</span>
                </div>
                <Separator orientation="vertical" className="h-5" />
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>
                <Separator orientation="vertical" className="h-5" />
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{movie.runtime} min</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <Badge key={genre.id} variant="secondary">
                    {genre.name}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                {trailer && (
                  <Button asChild variant="outline" size="lg">
                    <a
                      href={`https://www.youtube.com/watch?v=${trailer.key}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Watch Trailer
                    </a>
                  </Button>
                )}
                <Button variant="outline" size="lg">
                  <Bookmark className="mr-2 h-5 w-5" /> Add to My List
                </Button>
              </div>

              <p className="mt-6 text-lg text-muted-foreground">
                {movie.overview}
              </p>
            </div>
          </div>
          
           <div className="my-12">
            <Tabs defaultValue="server1" className="w-full">
              <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto">
                <TabsTrigger value="server1">Server 1</TabsTrigger>
                <TabsTrigger value="server2">Server 2</TabsTrigger>
              </TabsList>
              <TabsContent value="server1">
                <div className="bg-black rounded-lg overflow-hidden w-full max-w-4xl mx-auto mt-4 shadow-2xl">
                  <VideoPlayer src={vidsrcUrl} title={`Watch ${movie.title} - Server 1`} />
                </div>
              </TabsContent>
              <TabsContent value="server2">
                <div className="bg-black rounded-lg overflow-hidden w-full max-w-4xl mx-auto mt-4 shadow-2xl">
                  <VideoPlayer src={embed2Url} title={`Watch ${movie.title} - Server 2`} />
                </div>
              </TabsContent>
            </Tabs>
          </div>


          <div className="mt-12">
            <CastList cast={credits.cast} />
          </div>
        </div>

        <div className="flex flex-col space-y-12 py-12">
          {similar.results.length > 0 && (
            <MovieCarousel title="Similar Movies" items={similar.results} />
          )}
          {recommendations.results.length > 0 && (
            <MovieCarousel
              title="Recommended Movies"
              items={recommendations.results}
            />
          )}
        </div>
      </div>
    </>
  );
}
