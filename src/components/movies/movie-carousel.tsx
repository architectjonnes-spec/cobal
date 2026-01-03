import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { MediaItem } from '@/lib/types';
import { MovieCard } from './movie-card';

interface MovieCarouselProps {
  title: string;
  items: MediaItem[];
  onRemoveItem?: (id: number) => void;
}

export function MovieCarousel({ title, items, onRemoveItem }: MovieCarouselProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="container mx-auto px-4 md:px-6">
      <h2 className="text-2xl font-headline font-bold mb-4">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}
        className="w-full group relative"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {items.map((item) => (
            <CarouselItem
              key={item.id}
              className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
            >
              <MovieCard item={item} onRemove={onRemoveItem} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 ml-4 h-12 w-12 rounded-full bg-black/50 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:left-4 disabled:opacity-0" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 mr-4 h-12 w-12 rounded-full bg-black/50 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:right-4 disabled:opacity-0" />
      </Carousel>
    </section>
  );
}
