import { VideoPlayer } from "@/components/movies/video-player";
import { getTvShowDetails } from "@/lib/tmdb";
import { notFound } from "next/navigation";

interface WatchTvPageProps {
  params: {
    id: string;
    season: string;
    episode: string;
  };
}

export default async function WatchTvPage({ params }: WatchTvPageProps) {
  const show = await getTvShowDetails(params.id).catch(() => notFound());

  const streamUrl = `https://www.2embed.cc/embedtv/${params.id}&s=${params.season}&e=${params.episode}`;
  const title = `${show.name} - Season ${params.season} Episode ${params.episode}`;
  
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <div className="w-full max-w-6xl mx-auto py-8 px-4 flex-grow flex flex-col">
        <h1 className="text-2xl md:text-4xl font-headline mb-2">{show.name}</h1>
        <h2 className="text-lg md:text-xl font-body mb-4 text-muted-foreground">Season {params.season} &middot; Episode ${params.episode}</h2>
        <div className="flex-grow w-full rounded-lg overflow-hidden shadow-2xl">
          <VideoPlayer src={streamUrl} title={`Watch ${title}`} />
        </div>
      </div>
    </div>
  );
}
