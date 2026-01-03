import Link from 'next/link';
import Image from 'next/image';
import { Star, X } from 'lucide-react';

import { getImageUrl } from '@/lib/tmdb';
import { isMovie, type MediaItem } from '@/lib/types';
import { Button } from '../ui/button';

interface MovieCardProps {
  item: MediaItem;
  onRemove?: (id: number) => void;
}

// Function to create a URL-friendly slug
function createSlug(title: string, id: number) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric chars with -
    .replace(/^-+|-+$/g, '');   // Remove leading/trailing dashes
  return `${slug}-${id}`;
}


export function MovieCard({ item, onRemove }: MovieCardProps) {
  const title = isMovie(item) ? item.title : item.name;
  const slug = createSlug(title, item.id);
  const href = isMovie(item) ? `/movie/${slug}` : `/tv/${slug}`;
  const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onRemove) {
      onRemove(item.id);
    }
  };

  return (
    <div className="group relative">
        <Link href={href} className="block relative aspect-[2/3] overflow-hidden rounded-lg">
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
        {onRemove && (
            <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
            onClick={handleRemove}
            aria-label="Remove from list"
            >
            <X className="h-4 w-4" />
            </Button>
        )}
    </div>
  );
}
