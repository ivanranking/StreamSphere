import { useQuery } from "@tanstack/react-query";
import type { Movie, SearchMoviesParams } from "@shared/schema";

export function useMovies() {
  return useQuery<Movie[]>({
    queryKey: ["/api/movies"],
  });
}

export function useMovie(id: string) {
  return useQuery<Movie>({
    queryKey: ["/api/movies", id],
    enabled: !!id,
  });
}

export function useSearchMovies(params: SearchMoviesParams) {
  const searchParams = new URLSearchParams();
  
  if (params.title) searchParams.append('title', params.title);
  if (params.genre) searchParams.append('genre', params.genre);
  if (params.year) searchParams.append('year', params.year.toString());
  if (params.featured !== undefined) searchParams.append('featured', params.featured.toString());
  if (params.trending !== undefined) searchParams.append('trending', params.trending.toString());
  
  return useQuery<Movie[]>({
    queryKey: ["/api/movies/search", searchParams.toString()],
  });
}

export function useFeaturedMovie() {
  return useQuery<Movie>({
    queryKey: ["/api/movies/featured"],
  });
}

export function useTrendingMovies() {
  return useQuery<Movie[]>({
    queryKey: ["/api/movies/trending"],
  });
}

export function useMoviesByGenre(genre: string) {
  return useQuery<Movie[]>({
    queryKey: ["/api/movies/genre", genre],
    enabled: !!genre,
  });
}

export function useRecentMovies(limit?: number) {
  return useQuery<Movie[]>({
    queryKey: ["/api/movies/recent", limit?.toString() || "10"],
  });
}
