import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import MovieGrid from "@/components/movie-grid";
import SearchFilters from "@/components/search-filters";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Movies() {
  const [searchParams, setSearchParams] = useState({
    title: "",
    genre: "",
    year: null as number | null,
  });

  const { data: movies = [], isLoading } = useQuery({
    queryKey: ["movies", searchParams],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchParams.title) params.append("title", searchParams.title);
      if (searchParams.genre) params.append("genre", searchParams.genre);
      if (searchParams.year) params.append("year", searchParams.year.toString());

      const response = await fetch(`/api/movies?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch movies");
      return response.json();
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Movies</h1>
          <p className="text-muted-foreground">
            Discover and explore our extensive movie collection
          </p>
        </div>

        <SearchFilters
          filters={{
            title: searchParams.title,
            genre: searchParams.genre,
            year: searchParams.year || undefined,
          }}
          onFiltersChange={(newFilters) => setSearchParams({
            title: newFilters.title || "",
            genre: newFilters.genre || "",
            year: newFilters.year || null,
          })}
        />

        <MovieGrid
          title="All Movies"
          movies={movies}
          isLoading={isLoading}
          onPlayMovie={(movieId) => console.log("Play movie:", movieId)}
        />
      </div>
    </div>
  );
}