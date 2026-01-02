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
}

export function MovieCarousel({ title, items }: MovieCarouselProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="container mx-auto px-4 md:px-6">
      <h2 className="text-2xl font-headline font-bold mb-4">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full group"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {items.map((item) => (
            <CarouselItem
              key={item.id}
              className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
            >
              <MovieCard item={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-12 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity" />
        <CarouselNext className="mr-12 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity" />
      </Carousel>
    </section>
  );
}
