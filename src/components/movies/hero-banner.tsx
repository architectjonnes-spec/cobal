import Image from 'next/image';
import Link from 'next/link';
import { getImageUrl } from '@/lib/tmdb';
import { isMovie, type MediaItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlayCircle, Info } from 'lucide-react';

interface HeroBannerProps {
  item: MediaItem;
}

export function HeroBanner({ item }: HeroBannerProps) {
  const title = isMovie(item) ? item.title : item.name;
  const href = isMovie(item) ? `/movie/${item.id}` : `/tv/${item.id}`;
  const watchHref = isMovie(item) ? `/watch/movie/${item.id}` : `/watch/tv/${item.id}/1/1`;

  return (
    <div className="relative h-[60vh] md:h-[85vh] w-full">
      <Image
        src={getImageUrl(item.backdrop_path, 'original')}
        alt={`Backdrop for ${title}`}
        fill
        className="object-cover object-top"
        priority
        data-ai-hint="movie backdrop"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="absolute inset-0 flex items-end container mx-auto px-4 md:px-6 pb-12 md:pb-24">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
            {title}
          </h1>
          <p className="mt-4 text-sm md:text-lg line-clamp-3 drop-shadow-md text-foreground">
            {item.overview}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <Button asChild size="lg" className="font-bold">
              <Link href={watchHref}>
                <PlayCircle className="mr-2 h-6 w-6" />
                Watch Now
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-bold">
              <Link href={href}>
                <Info className="mr-2 h-6 w-6" />
                More Info
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
