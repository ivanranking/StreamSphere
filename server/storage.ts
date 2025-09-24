import { type Movie, type InsertMovie, type SearchMoviesParams } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Movie operations
  getMovie(id: string): Promise<Movie | undefined>;
  getMovies(): Promise<Movie[]>;
  searchMovies(params: SearchMoviesParams): Promise<Movie[]>;
  getFeaturedMovie(): Promise<Movie | undefined>;
  getTrendingMovies(): Promise<Movie[]>;
  getMoviesByGenre(genre: string): Promise<Movie[]>;
  getRecentMovies(limit?: number): Promise<Movie[]>;
  createMovie(movie: InsertMovie): Promise<Movie>;
  updateMovie(id: string, movie: Partial<InsertMovie>): Promise<Movie | undefined>;
  deleteMovie(id: string): Promise<boolean>;
  
  // User operations (keeping existing)
  getUser(id: string): Promise<any | undefined>;
  getUserByUsername(username: string): Promise<any | undefined>;
  createUser(user: any): Promise<any>;
}

export class MemStorage implements IStorage {
  private movies: Map<string, Movie>;
  private users: Map<string, any>;

  constructor() {
    this.movies = new Map();
    this.users = new Map();
    this.seedMovies();
  }

  private seedMovies() {
    const sampleMovies: InsertMovie[] = [
      {
        title: "Blade Runner 2049",
        description: "A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard.",
        synopsis: "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
        year: 2017,
        duration: 164,
        rating: 8.0,
        genre: "Sci-Fi",
        cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas", "Jared Leto"],
        director: "Denis Villeneuve",
        posterUrl: "https://images.unsplash.com/photo-1518594023914-1e9b70ff6267?w=400&h=600&fit=crop",
        backdropUrl: "https://images.unsplash.com/photo-1518594023914-1e9b70ff6267?w=1200&h=600&fit=crop",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        downloadUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        featured: true,
        trending: true,
      },
      {
        title: "The Matrix",
        description: "A computer hacker learns from mysterious rebels about the true nature of his reality.",
        synopsis: "Neo, a computer programmer and hacker, has always questioned the reality of the world around him. When mysterious figures contact him, he discovers that life as he knows it is actually a sophisticated simulation called the Matrix.",
        year: 1999,
        duration: 136,
        rating: 8.7,
        genre: "Sci-Fi",
        cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
        director: "The Wachowskis",
        posterUrl: "https://images.unsplash.com/photo-1601651851664-3b73edd48d9e?w=400&h=600&fit=crop",
        backdropUrl: "https://images.unsplash.com/photo-1601651851664-3b73edd48d9e?w=1200&h=600&fit=crop",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        downloadUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        trending: true,
      },
      {
        title: "John Wick 4",
        description: "John Wick uncovers a path to defeating The High Table.",
        synopsis: "With the price on his head ever increasing, legendary hit man John Wick takes his fight against the High Table global as he seeks out the most powerful players in the underworld, from New York to Paris to Japan to Berlin.",
        year: 2023,
        duration: 169,
        rating: 7.9,
        genre: "Action",
        cast: ["Keanu Reeves", "Donnie Yen", "Bill Skarsgård"],
        director: "Chad Stahelski",
        posterUrl: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop",
        backdropUrl: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1200&h=600&fit=crop",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        downloadUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        trending: true,
      },
      {
        title: "Avengers: Endgame",
        description: "The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
        synopsis: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        year: 2019,
        duration: 181,
        rating: 8.4,
        genre: "Action",
        cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth"],
        director: "Anthony Russo, Joe Russo",
        posterUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=600&fit=crop",
        backdropUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1200&h=600&fit=crop",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        downloadUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        trending: true,
      },
      {
        title: "The Notebook",
        description: "A poor yet passionate young man falls in love with a rich young woman.",
        synopsis: "An epic love story centered around an older man reading aloud to a woman with dementia from a faded notebook. The story he reads follows two young lovers named Allie Hamilton and Noah Calhoun, who meet one evening at a carnival.",
        year: 2004,
        duration: 123,
        rating: 7.8,
        genre: "Romance",
        cast: ["Ryan Gosling", "Rachel McAdams", "James Garner"],
        director: "Nick Cassavetes",
        posterUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=600&fit=crop",
        backdropUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200&h=600&fit=crop",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        downloadUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        trending: false,
      },
      {
        title: "The Conjuring",
        description: "Paranormal investigators help a family terrorized by a dark presence in their farmhouse.",
        synopsis: "Before there was Amityville, there was Harrisville. Based on a true story, The Conjuring tells the horrifying tale of how world-renowned paranormal investigators Ed and Lorraine Warren were called upon to help a family terrorized by a dark presence.",
        year: 2013,
        duration: 112,
        rating: 7.5,
        genre: "Horror",
        cast: ["Vera Farmiga", "Patrick Wilson", "Lili Taylor"],
        director: "James Wan",
        posterUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
        backdropUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        downloadUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        trending: false,
      }
    ];

    sampleMovies.forEach(movie => {
      const id = randomUUID();
      const fullMovie: Movie = { 
        ...movie, 
        id,
        featured: movie.featured ?? false,
        trending: movie.trending ?? false
      };
      this.movies.set(id, fullMovie);
    });
  }

  async getMovie(id: string): Promise<Movie | undefined> {
    return this.movies.get(id);
  }

  async getMovies(): Promise<Movie[]> {
    return Array.from(this.movies.values());
  }

  async searchMovies(params: SearchMoviesParams): Promise<Movie[]> {
    const movies = Array.from(this.movies.values());
    
    return movies.filter(movie => {
      if (params.title && !movie.title.toLowerCase().includes(params.title.toLowerCase())) {
        return false;
      }
      if (params.genre && movie.genre !== params.genre) {
        return false;
      }
      if (params.year && movie.year !== params.year) {
        return false;
      }
      if (params.featured !== undefined && movie.featured !== params.featured) {
        return false;
      }
      if (params.trending !== undefined && movie.trending !== params.trending) {
        return false;
      }
      return true;
    });
  }

  async getFeaturedMovie(): Promise<Movie | undefined> {
    const movies = Array.from(this.movies.values());
    return movies.find(movie => movie.featured);
  }

  async getTrendingMovies(): Promise<Movie[]> {
    const movies = Array.from(this.movies.values());
    return movies.filter(movie => movie.trending);
  }

  async getMoviesByGenre(genre: string): Promise<Movie[]> {
    const movies = Array.from(this.movies.values());
    return movies.filter(movie => movie.genre === genre);
  }

  async getRecentMovies(limit: number = 10): Promise<Movie[]> {
    const movies = Array.from(this.movies.values());
    return movies
      .sort((a, b) => b.year - a.year)
      .slice(0, limit);
  }

  async createMovie(insertMovie: InsertMovie): Promise<Movie> {
    const id = randomUUID();
    const movie: Movie = { 
      ...insertMovie, 
      id,
      featured: insertMovie.featured ?? false,
      trending: insertMovie.trending ?? false
    };
    this.movies.set(id, movie);
    return movie;
  }

  async updateMovie(id: string, updateData: Partial<InsertMovie>): Promise<Movie | undefined> {
    const movie = this.movies.get(id);
    if (!movie) return undefined;
    
    const updatedMovie = { ...movie, ...updateData };
    this.movies.set(id, updatedMovie);
    return updatedMovie;
  }

  async deleteMovie(id: string): Promise<boolean> {
    return this.movies.delete(id);
  }

  // Keep existing user methods
  async getUser(id: string): Promise<any | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<any | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: any): Promise<any> {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
}

export const storage = new MemStorage();
