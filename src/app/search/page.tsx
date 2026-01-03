'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useEffect, useState, Suspense } from 'react'
import { searchMulti } from '@/lib/tmdb'
import type { MediaItem } from '@/lib/types'
import { MovieCard } from '@/components/movies/movie-card'
import { Skeleton } from '@/components/ui/skeleton'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/search');
    }
  };

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto mb-8">
      <Input
        type="search"
        placeholder="Search movies, TV shows..."
        className="h-12 pr-12 text-lg"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />
      <Button type="submit" variant="ghost" size="icon" className="absolute right-0 top-0 h-12 w-12 text-muted-foreground">
        <Search className="h-5 w-5" />
        <span className="sr-only">Search</span>
      </Button>
    </form>
  );
}


function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q')
  const [results, setResults] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (query) {
      setLoading(true)
      searchMulti(query)
        .then((res) => {
          // Filter out people from results
          const mediaResults = res.results.filter(
            (item) => item.media_type === 'movie' || item.media_type === 'tv'
          );
          setResults(mediaResults)
        })
        .catch(console.error)
        .finally(() => setLoading(false))
    } else {
        setResults([]);
        setLoading(false);
    }
  }, [query])

  if (!query && !loading) {
    return (
        <div className="text-center pt-16">
            <Search className="mx-auto h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-2xl font-headline">Find your next favorite</h2>
            <p className="mt-2 text-muted-foreground">Search for movies and TV shows to watch.</p>
        </div>
    )
  }

  return (
    <div>
      {query && <h1 className="text-3xl font-headline font-bold mb-6">
        Results for &quot;{query}&quot;
      </h1>}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[2/3]" />
          ))}
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {results.map((item) => (
            <MovieCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        query && !loading && (
          <div className="text-center pt-16">
            <h2 className="text-xl font-headline">No results found</h2>
            <p className="text-muted-foreground">Try a different search term.</p>
          </div>
        )
      )}
    </div>
  )
}


export default function SearchPage() {
    return (
        <div className="container mx-auto px-4 md:px-6 py-24 min-h-screen">
            <Suspense fallback={<LoadingSkeleton />}>
                <SearchInput />
                <SearchResults />
            </Suspense>
        </div>
    )
}

function LoadingSkeleton() {
    return (
        <div>
        <Skeleton className="h-12 w-full max-w-2xl mx-auto mb-8" />
        <Skeleton className="h-10 w-1/2 mb-6" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[2/3]" />
          ))}
        </div>
      </div>
    )
}
