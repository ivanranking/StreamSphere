import { Play, Download, Star } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Movie } from "@shared/schema";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  movie: Movie;
  onPlayMovie: (movieId: string) => void;
  variant?: "grid" | "horizontal" | "list";
  className?: string;
}

export default function MovieCard({ movie, onPlayMovie, variant = "grid", className }: MovieCardProps) {
  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(movie.downloadUrl, '_blank');
  };

  if (variant === "list") {
    return (
      <Link href={`/movie/${movie.id}`}>
        <div className={cn("bg-card rounded-lg overflow-hidden group cursor-pointer", className)} data-testid={`card-movie-${movie.id}`}>
          <div className="flex">
            <div className="w-32 flex-shrink-0">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-32 object-cover"
                data-testid={`img-poster-${movie.id}`}
              />
            </div>
            <div className="flex-1 p-4">
              <h4 className="font-semibold mb-2" data-testid={`text-title-${movie.id}`}>
                {movie.title}
              </h4>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2" data-testid={`text-description-${movie.id}`}>
                {movie.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground" data-testid={`text-year-${movie.id}`}>
                    {movie.year}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 w-3 h-3 fill-current" />
                    <span className="text-sm" data-testid={`text-rating-${movie.id}`}>
                      {movie.rating}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onPlayMovie(movie.id);
                    }}
                    data-testid={`button-play-${movie.id}`}
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Play
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleDownload}
                    data-testid={`button-download-${movie.id}`}
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/movie/${movie.id}`}>
      <div className={cn("movie-card bg-card rounded-lg overflow-hidden group cursor-pointer", className)} data-testid={`card-movie-${movie.id}`}>
        <div className="aspect-[2/3] bg-muted relative overflow-hidden">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            data-testid={`img-poster-${movie.id}`}
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="text-center">
              <Play className="text-4xl text-white mb-2 mx-auto" />
              <p className="text-white font-semibold">Play</p>
            </div>
          </div>
        </div>
        <div className="p-3">
          <h4 className="font-semibold truncate" data-testid={`text-title-${movie.id}`}>
            {movie.title}
          </h4>
          <div className="flex items-center justify-between mt-1">
            <span className="text-sm text-muted-foreground" data-testid={`text-year-${movie.id}`}>
              {movie.year}
            </span>
            <div className="flex items-center space-x-1">
              <Star className="text-yellow-400 w-3 h-3 fill-current" />
              <span className="text-sm" data-testid={`text-rating-${movie.id}`}>
                {movie.rating}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
