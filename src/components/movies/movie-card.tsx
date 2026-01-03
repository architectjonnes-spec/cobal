import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';

import { getImageUrl } from '@/lib/tmdb';
import { isMovie, isTVShow, type MediaItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

interface MovieCardProps {
  item: MediaItem;
}

// Function to create a URL-friendly slug
function createSlug(title: string, id: number) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric chars with -
    .replace(/^-+|-+$/g, '');   // Remove leading/trailing dashes
  return `${slug}-${id}`;
}


export function MovieCard({ item }: MovieCardProps) {
  const title = isMovie(item) ? item.title : item.name;
  const slug = createSlug(title, item.id);
  const href = isMovie(item) ? `/movie/${slug}` : `/tv/${slug}`;
  const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';

  return (
    <Link href={href} className="group block relative aspect-[2/3] overflow-hidden rounded-lg">
      <Image
        src={getImageUrl(item.poster_path, 'w500')}
        alt={title}
        width={500}
        height={750}
        className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-105"
        data-ai-hint="movie poster"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="font-headline text-lg font-bold leading-tight">{title}</h3>
        {item.vote_average > 0 && (
            <div className="mt-1 flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold">{rating}</span>
            </div>
        )}
      </div>
    </Link>
  );
}
