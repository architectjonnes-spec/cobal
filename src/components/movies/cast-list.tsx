import Image from "next/image";
import { User } from "lucide-react";
import { getImageUrl } from "@/lib/tmdb";
import type { CastMember } from "@/lib/types";

interface CastListProps {
  cast: CastMember[];
}

export function CastList({ cast }: CastListProps) {
  if (!cast || cast.length === 0) return null;

  return (
    <div>
      <h3 className="text-2xl font-headline font-bold mb-4">Cast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {cast.slice(0, 10).map((member) => (
          <div key={member.id} className="flex flex-col items-center text-center">
            <div className="relative w-24 h-24 rounded-full overflow-hidden bg-muted flex items-center justify-center">
              {member.profile_path ? (
                <Image
                  src={getImageUrl(member.profile_path, "w500")}
                  alt={member.name}
                  width={96}
                  height={96}
                  className="object-cover w-full h-full"
                  data-ai-hint="person face"
                />
              ) : (
                <User className="w-12 h-12 text-muted-foreground" />
              )}
            </div>
            <p className="mt-2 font-semibold text-sm">{member.name}</p>
            <p className="text-xs text-muted-foreground">{member.character}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
