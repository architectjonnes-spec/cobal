'use client';

import { List } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import Loading from '../loading';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function MyListPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);
  
  if (loading || !user) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto flex h-[calc(100vh-4rem)] flex-col items-center justify-center gap-6 text-center px-4 md:px-6 pt-16">
      <List className="h-16 w-16 text-muted-foreground" />
      <h2 className="text-3xl font-headline font-bold">My List</h2>
      <p className="text-lg text-muted-foreground">
        You haven't added any movies or TV shows to your list yet.
      </p>
    </div>
  );
}
