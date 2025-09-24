import { useParams } from "wouter";
import { useState } from "react";
import { ArrowLeft, Play, Download, Plus, Star } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import VideoPlayer from "@/components/video-player";
import { useMovie } from "@/hooks/use-movies";
import { formatDuration } from "@/lib/utils";

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const [showPlayer, setShowPlayer] = useState(false);
  const { data: movie, isLoading, error } = useMovie(id!);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="relative h-96">
          <Skeleton className="w-full h-full" />
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-6">
            <Skeleton className="w-48 h-72" />
            <div className="flex-1 space-y-4">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Movie Not Found</h1>
          <Link href="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    window.open(movie.downloadUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="absolute top-4 left-4 z-50">
        <Link href="/">
          <Button variant="outline" size="sm" data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>
      </div>

      {/* Backdrop */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-48 rounded-lg"
              data-testid="img-poster"
            />
          </div>

          {/* Details */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4" data-testid="text-title">
              {movie.title}
            </h1>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="font-semibold" data-testid="text-rating">
                  {movie.rating}
                </span>
              </div>
              <span className="text-muted-foreground" data-testid="text-year">
                {movie.year}
              </span>
              <Badge variant="secondary" data-testid="text-genre">
                {movie.genre}
              </Badge>
              <span className="text-muted-foreground" data-testid="text-duration">
                {formatDuration(movie.duration)}
              </span>
            </div>

            <p className="text-muted-foreground mb-6 text-lg" data-testid="text-synopsis">
              {movie.synopsis}
            </p>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Director</h3>
              <p className="text-muted-foreground" data-testid="text-director">
                {movie.director}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="font-semibold mb-2">Cast</h3>
              <div className="flex flex-wrap gap-2">
                {movie.cast.map((actor, index) => (
                  <Badge key={index} variant="outline" data-testid={`text-cast-${index}`}>
                    {actor}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <Button
                size="lg"
                onClick={() => setShowPlayer(true)}
                data-testid="button-play"
              >
                <Play className="w-5 h-5 mr-2" />
                Play Now
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleDownload}
                data-testid="button-download"
              >
                <Download className="w-5 h-5 mr-2" />
                Download HD
              </Button>
              <Button
                variant="outline"
                size="lg"
                data-testid="button-watchlist"
              >
                <Plus className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Player */}
      {showPlayer && (
        <VideoPlayer
          movieId={movie.id}
          onClose={() => setShowPlayer(false)}
        />
      )}
    </div>
  );
}
