import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import MovieGrid from "@/components/movie-grid";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Series() {
  const [searchParams, setSearchParams] = useState({
    title: "",
    genre: "",
    year: null as number | null,
  });

  const { data: series = [], isLoading } = useQuery({
    queryKey: ["series", searchParams],
    queryFn: async () => {
      // For now, return movies as series placeholder
      // In a real app, you'd have a separate series API
      const params = new URLSearchParams();
      if (searchParams.title) params.append("title", searchParams.title);
      if (searchParams.genre) params.append("genre", searchParams.genre);
      if (searchParams.year) params.append("year", searchParams.year.toString());

      const response = await fetch(`/api/movies?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch series");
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
          <h1 className="text-4xl font-bold text-foreground mb-2">TV Series</h1>
          <p className="text-muted-foreground">
            Discover and explore our extensive TV series collection
          </p>
        </div>

        <MovieGrid
          title="All Series"
          movies={series}
          isLoading={isLoading}
          onPlayMovie={(seriesId) => console.log("Play series:", seriesId)}
        />
      </div>
    </div>
  );
}