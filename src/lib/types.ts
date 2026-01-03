export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

interface BaseItem {
  id: number;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  genre_ids: number[];
  genres: Genre[];
}

export interface Movie extends BaseItem {
  title: string;
  release_date: string;
  runtime: number;
  media_type?: 'movie';
}

export interface Season {
  air_date: string;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  season_number: number;
}

export interface TVShow extends BaseItem {
  name: string;
  first_air_date: string;
  episode_run_time: number[];
  number_of_seasons: number;
  number_of_episodes: number;
  seasons?: Season[];
  media_type?: 'tv';
}

export type MediaItem = Movie | TVShow;

export interface Genre {
  id: number;
  name: string;
}

export interface GenreResponse {
  genres: Genre[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface Video {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;
  name: string;
  site: 'YouTube' | 'Vimeo';
  size: number;
  type: 'Trailer' | 'Teaser' | 'Clip' | 'Featurette' | 'Behind the Scenes' | 'Bloopers';
}

export interface Credits {
  cast: CastMember[];
}

export interface VideoResponse {
  results: Video[];
}

export function isMovie(item: MediaItem): item is Movie {
  return 'title' in item || item.media_type === 'movie';
}

export function isTVShow(item: MediaItem): item is TVShow {
  return 'name' in item || item.media_type === 'tv';
}
