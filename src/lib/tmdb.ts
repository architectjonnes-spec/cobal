import type { Credits, Genre, GenreResponse, MediaItem, Movie, PaginatedResponse, TVShow, VideoResponse } from './types';

const API_KEY = '5a29358c68bb2ecb1bcc2b387dae70f7';
const API_BASE_URL = 'https://api.themoviedb.org/3';

async function fetchFromTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${API_BASE_URL}/${endpoint}`);
  url.searchParams.append('api_key', API_KEY);
  Object.entries(params).forEach(([key, value]) => url.searchParams.append(key, value));

  const response = await fetch(url.toString(), {
    next: { revalidate: 3600 } // Revalidate data every hour
  });

  if (!response.ok) {
    const error = await response.json();
    console.error(`API Error fetching ${endpoint}:`, error.status_message);
    throw new Error(`Failed to fetch from TMDB: ${error.status_message}`);
  }
  return response.json();
}

export function getImageUrl(path: string | null, size: 'w500' | 'w780' | 'w1280' | 'original' = 'w500') {
  if (!path) {
    if (size === 'original') { // This is used for backdrops
      return 'https://placehold.co/1280x720/334155/e2e8f0?text=No+Image';
    }
    // Most other uses are posters
    return 'https://placehold.co/500x750/334155/e2e8f0?text=No+Image';
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

// Generic Fetchers
export const getTrending = (time_window: 'day' | 'week') => fetchFromTMDB<PaginatedResponse<MediaItem>>(`trending/all/${time_window}`);
export const getPopularMovies = (page = '1') => fetchFromTMDB<PaginatedResponse<Movie>>('movie/popular', { page });
export const getTopRatedMovies = (page = '1') => fetchFromTMDB<PaginatedResponse<Movie>>('movie/top_rated', { page });
export const getUpcomingMovies = (page = '1') => fetchFromTMDB<PaginatedResponse<Movie>>('movie/upcoming', { page });
export const getPopularTvShows = (page = '1') => fetchFromTMDB<PaginatedResponse<TVShow>>('tv/popular', { page });
export const getTopRatedTvShows = (page = '1') => fetchFromTMDB<PaginatedResponse<TVShow>>('tv/top_rated', { page });
export const getMoviesByGenre = (genreId: number, page = '1') => fetchFromTMDB<PaginatedResponse<Movie>>('discover/movie', { with_genres: String(genreId), page });
export const getTvShowsByGenre = (genreId: number, page = '1') => fetchFromTMDB<PaginatedResponse<TVShow>>('discover/tv', { with_genres: String(genreId), page });
export const getMovieGenres = () => fetchFromTMDB<GenreResponse>('genre/movie/list');
export const getTvShowGenres = () => fetchFromTMDB<GenreResponse>('genre/tv/list');

// Detail Fetchers
export const getMovieDetails = (id: string) => fetchFromTMDB<Movie>(`movie/${id}`);
export const getMovieCredits = (id: string) => fetchFromTMDB<Credits>(`movie/${id}/credits`);
export const getMovieVideos = (id: string) => fetchFromTMDB<VideoResponse>(`movie/${id}/videos`);
export const getSimilarMovies = (id: string) => fetchFromTMDB<PaginatedResponse<Movie>>(`movie/${id}/similar`);
export const getRecommendedMovies = (id: string) => fetchFromTMDB<PaginatedResponse<Movie>>(`movie/${id}/recommendations`);

export const getTvShowDetails = (id: string) => fetchFromTMDB<TVShow>(`tv/${id}`);
export const getTvShowCredits = (id: string) => fetchFromTMDB<Credits>(`tv/${id}/credits`);
export const getTvShowVideos = (id: string) => fetchFromTMDB<VideoResponse>(`tv/${id}/videos`);
export const getSimilarTvShows = (id: string) => fetchFromTMDB<PaginatedResponse<TVShow>>(`tv/${id}/similar`);
export const getRecommendedTvShows = (id: string) => fetchFromTMDB<PaginatedResponse<TVShow>>(`tv/${id}/recommendations`);

// Search
export const searchMulti = (query: string, page = '1') => fetchFromTMDB<PaginatedResponse<MediaItem>>('search/multi', { query, page });
