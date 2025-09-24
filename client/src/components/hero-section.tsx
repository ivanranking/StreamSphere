import { Play, Download, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDuration } from "@/lib/utils";
import type { Movie } from "@shared/schema";

interface HeroSectionProps {
  movie?: Movie;
  isLoading?: boolean;
  onPlayMovie: (movieId: string) => void;
}

export default function HeroSection({ movie, isLoading, onPlayMovie }: HeroSectionProps) {
  if (isLoading) {
    return (
      <section className="relative h-[70vh] overflow-hidden">
        <Skeleton className="absolute inset-0" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-lg space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-2/3" />
            <div className="flex space-x-4">
              <Skeleton className="h-12 w-32" />
              <Skeleton className="h-12 w-32" />
              <Skeleton className="h-12 w-12" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!movie) {
    return (
      <section className="relative h-[70vh] overflow-hidden bg-muted flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No Featured Movie Available</h2>
          <p className="text-muted-foreground">Check back later for featured content.</p>
        </div>
      </section>
    );
  }

  const handleDownload = () => {
    window.open(movie.downloadUrl, '_blank');
  };

  return (
    <section className="relative h-[70vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${movie.backdropUrl})` }}
      />
      <div className="absolute inset-0 hero-overlay" />
      
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-lg">
          <h2 className="text-5xl font-bold mb-4" data-testid="text-featured-title">
            {movie.title}
          </h2>
          <p className="text-lg text-muted-foreground mb-6" data-testid="text-featured-description">
            {movie.description}
          </p>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center space-x-1">
              <Star className="text-yellow-400 w-5 h-5 fill-current" />
              <span className="font-semibold" data-testid="text-featured-rating">
                {movie.rating}
              </span>
            </div>
            <span className="text-muted-foreground" data-testid="text-featured-year">
              {movie.year}
            </span>
            <Badge variant="secondary" data-testid="text-featured-genre">
              {movie.genre}
            </Badge>
            <span className="text-muted-foreground" data-testid="text-featured-duration">
              {formatDuration(movie.duration)}
            </span>
          </div>
          
          <div className="flex space-x-4">
            <Button
              size="lg"
              onClick={() => onPlayMovie(movie.id)}
              data-testid="button-play-featured"
            >
              <Play className="w-5 h-5 mr-2" />
              Play Now
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={handleDownload}
              data-testid="button-download-featured"
            >
              <Download className="w-5 h-5 mr-2" />
              Download
            </Button>
            <Button
              variant="outline"
              size="lg"
              data-testid="button-add-featured"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
