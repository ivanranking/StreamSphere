import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import MovieCard from "@/components/movie-card";
import type { Movie } from "@shared/schema";
import { cn } from "@/lib/utils";
import { Link } from "wouter";

interface MovieGridProps {
  title: string;
  movies: Movie[];
  isLoading?: boolean;
  onPlayMovie: (movieId: string) => void;
  variant?: "grid" | "horizontal" | "list";
  className?: string;
}

export default function MovieGrid({
  title,
  movies,
  isLoading,
  onPlayMovie,
  variant = "grid",
  className,
  ...props
}: MovieGridProps) {
  const getViewAllRoute = () => {
    if (title.toLowerCase().includes("trending")) return "/movies";
    if (title.toLowerCase().includes("action")) return "/movies";
    if (title.toLowerCase().includes("recent")) return "/movies";
    if (title.toLowerCase().includes("series")) return "/series";
    return "/movies";
  };
  if (isLoading) {
    return (
      <section className={cn("space-y-6", className)} {...props}>
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-6 w-20" />
        </div>
        
        <div className={cn(
          variant === "grid" && "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4",
          variant === "horizontal" && "flex space-x-4 overflow-x-auto category-scroll pb-4",
          variant === "list" && "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        )}>
          {Array.from({ length: variant === "horizontal" ? 8 : 6 }).map((_, index) => (
            <div key={index} className={cn(
              variant === "horizontal" && "flex-shrink-0 w-48"
            )}>
              <Skeleton className={cn(
                "rounded-lg",
                variant === "list" ? "h-32" : "aspect-[2/3]"
              )} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (movies.length === 0) {
    return (
      <section className={cn("space-y-6", className)} {...props}>
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold">{title}</h3>
        </div>
        <div className="text-center py-12">
          <p className="text-muted-foreground">No movies available in this category.</p>
        </div>
      </section>
    );
  }

  return (
    <section className={cn("space-y-6", className)} {...props}>
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">{title}</h3>
        <Button variant="ghost" className="text-primary hover:text-primary/80" asChild>
          <Link href={getViewAllRoute()}>
            View All
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </div>
      
      <div className={cn(
        variant === "grid" && "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4",
        variant === "horizontal" && "flex space-x-4 overflow-x-auto category-scroll pb-4",
        variant === "list" && "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      )}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onPlayMovie={onPlayMovie}
            variant={variant}
            className={variant === "horizontal" ? "flex-shrink-0 w-48" : ""}
          />
        ))}
      </div>
    </section>
  );
}
