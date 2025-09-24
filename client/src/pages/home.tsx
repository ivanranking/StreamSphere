import { useState } from "react";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import SearchFilters from "@/components/search-filters";
import MovieGrid from "@/components/movie-grid";
import Footer from "@/components/footer";
import VideoPlayer from "@/components/video-player";
import { useFeaturedMovie, useTrendingMovies, useMoviesByGenre, useRecentMovies } from "@/hooks/use-movies";
import { useAuth } from "@/hooks/use-auth";

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState<string | null>(null);
  const [searchFilters, setSearchFilters] = useState({
    title: "",
    genre: "",
    year: undefined as number | undefined,
  });
  const { user } = useAuth();

  const { data: featuredMovie, isLoading: featuredLoading } = useFeaturedMovie();
  const { data: trendingMovies, isLoading: trendingLoading } = useTrendingMovies();
  const { data: actionMovies, isLoading: actionLoading } = useMoviesByGenre("Action");
  const { data: recentMovies, isLoading: recentLoading } = useRecentMovies();

  const handlePlayMovie = (movieId: string) => {
    setSelectedMovie(movieId);
  };

  const handleClosePlayer = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* Personalized welcome message for authenticated users */}
      {user && (
        <div className="bg-primary/10 border-b border-primary/20">
          <div className="container mx-auto px-4 py-3">
            <p className="text-sm text-muted-foreground">
              Welcome back, <span className="font-semibold text-primary">{user.username}</span>! 👋
            </p>
          </div>
        </div>
      )}

      <HeroSection
        movie={featuredMovie}
        isLoading={featuredLoading}
        onPlayMovie={handlePlayMovie}
      />
      
      <main className="container mx-auto px-4 py-8 space-y-12">
        <SearchFilters 
          filters={searchFilters}
          onFiltersChange={setSearchFilters}
        />
        
        <MovieGrid
          title="Trending Now"
          movies={trendingMovies || []}
          isLoading={trendingLoading}
          onPlayMovie={handlePlayMovie}
          data-testid="trending-movies"
        />
        
        <MovieGrid
          title="Action Movies"
          movies={actionMovies || []}
          isLoading={actionLoading}
          onPlayMovie={handlePlayMovie}
          variant="horizontal"
          data-testid="action-movies"
        />
        
        <MovieGrid
          title="Recently Added"
          movies={recentMovies || []}
          isLoading={recentLoading}
          onPlayMovie={handlePlayMovie}
          variant="list"
          data-testid="recent-movies"
        />
      </main>
      
      <Footer />
      
      {selectedMovie && (
        <VideoPlayer
          movieId={selectedMovie}
          onClose={handleClosePlayer}
        />
      )}
    </div>
  );
}
