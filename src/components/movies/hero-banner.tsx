'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getImageUrl } from '@/lib/tmdb';
import { isMovie, type MediaItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Info } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface HeroBannerProps {
  items: MediaItem[];
}

export function HeroBanner({ items }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, 7000); // Change slide every 7 seconds

    return () => clearInterval(interval);
  }, [items.length]);

  if (!items || items.length === 0) {
    return null; // or a placeholder
  }

  const item = items[currentIndex];
  const title = isMovie(item) ? item.title : item.name;
  const href = isMovie(item) ? `/movie/${createSlug(title, item.id)}` : `/tv/${createSlug(title, item.id)}`;

  return (
    <div className="relative h-[60vh] md:h-[85vh] w-full overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 1 } }}
          exit={{ opacity: 0, transition: { duration: 1 } }}
          className="absolute inset-0"
        >
          <Image
            src={getImageUrl(item.backdrop_path, 'original')}
            alt={`Backdrop for ${title}`}
            fill
            className="object-cover object-top"
            priority={currentIndex === 0}
            data-ai-hint="movie backdrop"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="absolute inset-0 flex items-end container mx-auto px-4 md:px-6 pb-12 md:pb-24">
        <AnimatePresence>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.8 } }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
              {title}
            </h1>
            <p className="mt-4 text-sm md:text-lg line-clamp-3 drop-shadow-md text-foreground">
              {item.overview}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <Button asChild size="lg" variant="secondary" className="font-bold">
                <Link href={href}>
                  <Info className="mr-2 h-6 w-6" />
                  More Info
                </Link>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Function to create a URL-friendly slug
function createSlug(title: string, id: number) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric chars with -
    .replace(/^-+|-+$/g, '');   // Remove leading/trailing dashes
  return `${slug}-${id}`;
}
