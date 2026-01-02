import { VideoPlayer } from "@/components/movies/video-player";
import { getMovieDetails } from "@/lib/tmdb";
import { notFound } from "next/navigation";

export default async function WatchMoviePage({ params }: { params: { id: string } }) {
  const movie = await getMovieDetails(params.id).catch(() => notFound());

  const streamUrl = `https://vidsrc.to/embed/movie/${params.id}`;

  return (
    <div className="min-h-screen bg-black flex flex-col">
        <div className="w-full max-w-6xl mx-auto py-8 px-4 flex-grow flex flex-col">
            <h1 className="text-2xl md:text-4xl font-headline mb-4">{movie.title}</h1>
            <div className="flex-grow w-full rounded-lg overflow-hidden shadow-2xl">
                 <VideoPlayer src={streamUrl} title={`Watch ${movie.title}`} />
            </div>
        </div>
    </div>
  );
}
