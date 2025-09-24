import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import MovieGrid from "@/components/movie-grid";
import { useAuth } from "@/hooks/use-auth";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function MyList() {
  const { user } = useAuth();

  const { data: myMovies = [], isLoading } = useQuery({
    queryKey: ["my-movies"],
    queryFn: async () => {
      // For now, return all movies as placeholder
      // In a real app, you'd fetch user's saved movies
      const response = await fetch("/api/movies");
      if (!response.ok) throw new Error("Failed to fetch movies");
      return response.json();
    },
    enabled: !!user, // Only fetch if user is logged in
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
          <p className="text-muted-foreground mb-6">
            You need to be signed in to view your list.
          </p>
          <Link href="/signin">
            <Button>Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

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
          <h1 className="text-4xl font-bold text-foreground mb-2">My List</h1>
          <p className="text-muted-foreground">
            Your personal collection of saved movies and series
          </p>
        </div>

        <MovieGrid
          title="My Saved Content"
          movies={myMovies}
          isLoading={isLoading}
          onPlayMovie={(movieId) => console.log("Play movie:", movieId)}
        />
      </div>
    </div>
  );
}