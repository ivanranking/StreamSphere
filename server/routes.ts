import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import path from "path";
import fs from "fs";
import { storage } from "./storage";
import { insertMovieSchema, searchMoviesSchema, loginSchema, registerSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all movies
  app.get("/api/movies", async (req, res) => {
    try {
      const movies = await storage.getMovies();
      res.json(movies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch movies" });
    }
  });

  // Search movies
  app.get("/api/movies/search", async (req, res) => {
    try {
      const params = searchMoviesSchema.parse({
        title: req.query.title as string,
        genre: req.query.genre as string,
        year: req.query.year ? parseInt(req.query.year as string) : undefined,
        featured: req.query.featured ? req.query.featured === 'true' : undefined,
        trending: req.query.trending ? req.query.trending === 'true' : undefined,
      });
      
      const movies = await storage.searchMovies(params);
      res.json(movies);
    } catch (error) {
      res.status(400).json({ message: "Invalid search parameters" });
    }
  });

  // Get featured movie
  app.get("/api/movies/featured", async (req, res) => {
    try {
      const movie = await storage.getFeaturedMovie();
      if (!movie) {
        return res.status(404).json({ message: "No featured movie found" });
      }
      res.json(movie);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured movie" });
    }
  });

  // Get trending movies
  app.get("/api/movies/trending", async (req, res) => {
    try {
      const movies = await storage.getTrendingMovies();
      res.json(movies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch trending movies" });
    }
  });

  // Get movies by genre
  app.get("/api/movies/genre/:genre", async (req, res) => {
    try {
      const { genre } = req.params;
      const movies = await storage.getMoviesByGenre(genre);
      res.json(movies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch movies by genre" });
    }
  });

  // Get recent movies (support both query param and path param)
  app.get("/api/movies/recent/:limit?", async (req, res) => {
    try {
      const limit = req.params.limit ? parseInt(req.params.limit) : 
                   req.query.limit ? parseInt(req.query.limit as string) : 10;
      const movies = await storage.getRecentMovies(limit);
      res.json(movies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch recent movies" });
    }
  });

  // Get single movie by ID
  app.get("/api/movies/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const movie = await storage.getMovie(id);
      
      if (!movie) {
        return res.status(404).json({ message: "Movie not found" });
      }
      
      res.json(movie);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch movie" });
    }
  });

  // Create new movie (admin functionality)
  app.post("/api/movies", async (req, res) => {
    try {
      const validatedData = insertMovieSchema.parse(req.body);
      const movie = await storage.createMovie(validatedData);
      
      res.status(201).json(movie);
    } catch (error: any) {
      res.status(400).json({ message: "Failed to create movie", error: error.message });
    }
  });

  // Update movie
  app.put("/api/movies/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updateSchema = insertMovieSchema.partial();
      const updateData = updateSchema.parse(req.body);
      
      const movie = await storage.updateMovie(id, updateData);
      
      if (!movie) {
        return res.status(404).json({ message: "Movie not found" });
      }
      
      res.json(movie);
    } catch (error: any) {
      res.status(400).json({ message: "Failed to update movie", error: error.message });
    }
  });

  // Delete movie
  app.delete("/api/movies/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteMovie(id);
      
      if (!success) {
        return res.status(404).json({ message: "Movie not found" });
      }
      
      res.json({ message: "Movie deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete movie" });
    }
  });

  // Stream video
  app.get("/api/stream/:filename", (req, res) => {
    const { filename } = req.params;
    const safeFilename = path.basename(filename); // Prevent path traversal
    const videoPath = path.join(process.cwd(), 'uploads', safeFilename);
    
    // Additional security check
    const uploadsDir = path.resolve(process.cwd(), 'uploads');
    const resolvedPath = path.resolve(videoPath);
    if (!resolvedPath.startsWith(uploadsDir)) {
      return res.status(403).json({ message: "Access denied" });
    }
    
    if (!fs.existsSync(videoPath)) {
      return res.status(404).json({ message: "Video file not found" });
    }

    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunksize = (end - start) + 1;
      const file = fs.createReadStream(videoPath, { start, end });
      const head = {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': 'video/mp4',
      };
      res.writeHead(206, head);
      file.pipe(res);
    } else {
      const head = {
        'Content-Length': fileSize,
        'Content-Type': 'video/mp4',
      };
      res.writeHead(200, head);
      fs.createReadStream(videoPath).pipe(res);
    }
  });

  // Download video
  app.get("/api/download/:filename", (req, res) => {
    const { filename } = req.params;
    const safeFilename = path.basename(filename); // Prevent path traversal
    const videoPath = path.join(process.cwd(), 'uploads', safeFilename);
    
    // Additional security check
    const uploadsDir = path.resolve(process.cwd(), 'uploads');
    const resolvedPath = path.resolve(videoPath);
    if (!resolvedPath.startsWith(uploadsDir)) {
      return res.status(403).json({ message: "Access denied" });
    }
    
    if (!fs.existsSync(videoPath)) {
      return res.status(404).json({ message: "Video file not found" });
    }

    res.download(videoPath, (err) => {
      if (err) {
        res.status(500).json({ message: "Failed to download file" });
      }
    });
  });

  // User authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const validatedData = registerSchema.parse(req.body);

      // Check if user already exists
      const existingUser = await storage.getUserByUsername(validatedData.username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const existingEmail = await storage.getUserByEmail(validatedData.email);
      if (existingEmail) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const user = await storage.createUser({
        username: validatedData.username,
        email: validatedData.email,
        password: validatedData.password,
      });

      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.status(201).json({
        message: "User created successfully",
        user: userWithoutPassword
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid registration data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create user", error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);

      const user = await storage.getUserByUsername(validatedData.username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await storage.verifyPassword(validatedData.password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Return user without password
      const { password, ...userWithoutPassword } = user;
      res.json({
        message: "Login successful",
        user: userWithoutPassword
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid login data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to login", error: error.message });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      // In a real app, you'd get the user from a session/JWT token
      // For now, we'll return a mock user or null
      res.json({ user: null });
    } catch (error) {
      res.status(500).json({ message: "Failed to get current user" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    try {
      // In a real app, you'd clear the session/JWT token
      res.json({ message: "Logout successful" });
    } catch (error) {
      res.status(500).json({ message: "Failed to logout" });
    }
  });

  // Serve uploaded files statically
  const uploadsDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.use('/uploads', express.static(uploadsDir));

  const httpServer = createServer(app);
  return httpServer;
}
