import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import MovieGrid from "@/components/movie-grid";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Genre() {
  const { genre } = useParams();
  const [searchParams, setSearchParams] = useState({
    title: "",
    year: null as number | null,
  });

  const { data: movies = [], isLoading } = useQuery({
    queryKey: ["movies", "genre", genre, searchParams],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append("genre", genre || "");
      if (searchParams.title) params.append("title", searchParams.title);
      if (searchParams.year) params.append("year", searchParams.year.toString());

      const response = await fetch(`/api/movies?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch movies");
      return response.json();
    },
    enabled: !!genre,
  });

  const getGenreDisplayName = (genreSlug: string) => {
    return genreSlug.charAt(0).toUpperCase() + genreSlug.slice(1).replace("-", " ");
  };

  if (!genre) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Genre Not Found</h1>
          <Link href="/movies">
            <Button>Browse All Movies</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/movies">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Movies
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {getGenreDisplayName(genre)} Movies
          </h1>
          <p className="text-muted-foreground">
            Explore our collection of {getGenreDisplayName(genre).toLowerCase()} movies
          </p>
        </div>

        <MovieGrid
          title={`${getGenreDisplayName(genre)} Movies`}
          movies={movies}
          isLoading={isLoading}
          onPlayMovie={(movieId) => console.log("Play movie:", movieId)}
        />
      </div>
    </div>
  );
}