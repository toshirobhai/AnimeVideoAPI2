import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { animeQuerySchema, type AnimeVideo } from "@shared/schema";

// Shuffle array using Fisher-Yates algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/anime - Returns anime edit videos with filtering and sorting
  app.get("/api/anime", async (req: Request, res: Response) => {
    try {
      // Parse and validate query parameters
      const queryResult = animeQuerySchema.safeParse(req.query);
      
      if (!queryResult.success) {
        return res.status(400).json({
          success: false,
          message: "Invalid query parameters",
          errors: queryResult.error.errors,
        });
      }

      const { keyword, tag, count, minDuration, maxDuration, sort } = queryResult.data;

      // Get all videos from storage
      let videos = await storage.getAllAnimeVideos();

      // Apply filters
      
      // Filter by keyword (case-insensitive title search)
      if (keyword) {
        const lowerKeyword = keyword.toLowerCase();
        videos = videos.filter(video => 
          video.title.toLowerCase().includes(lowerKeyword)
        );
      }

      // Filter by tag (match ANY tag in the array)
      if (tag) {
        const lowerTag = tag.toLowerCase();
        videos = videos.filter(video =>
          video.tags.some(t => t.toLowerCase() === lowerTag)
        );
      }

      // Filter by duration range
      if (minDuration !== undefined) {
        videos = videos.filter(video => video.duration >= minDuration);
      }

      if (maxDuration !== undefined) {
        videos = videos.filter(video => video.duration <= maxDuration);
      }

      // Check if any videos match the filters
      if (videos.length === 0) {
        return res.json({
          success: false,
          message: "No video found",
          requested: {
            keyword,
            tag,
            count,
            minDuration,
            maxDuration,
            sort,
          },
          total: 0,
          results: [],
        });
      }

      // Apply sorting
      switch (sort) {
        case 'title':
          videos.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case 'duration':
          videos.sort((a, b) => a.duration - b.duration);
          break;
        case 'random':
        default:
          videos = shuffleArray(videos);
          break;
      }

      // Limit results to requested count
      const results = videos.slice(0, count);

      // Return response
      return res.json({
        success: true,
        requested: {
          keyword,
          tag,
          count,
          minDuration,
          maxDuration,
          sort,
        },
        total: results.length,
        results,
      });

    } catch (error) {
      console.error("Error in /api/anime:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

// Export for Vercel serverless deployment
export default async function handler(req: Request, res: Response) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      message: "Method not allowed. Only GET requests are supported.",
    });
  }

  try {
    const queryResult = animeQuerySchema.safeParse(req.query);
    
    if (!queryResult.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid query parameters",
        errors: queryResult.error.errors,
      });
    }

    const { keyword, tag, count, minDuration, maxDuration, sort } = queryResult.data;

    let videos = await storage.getAllAnimeVideos();

    if (keyword) {
      const lowerKeyword = keyword.toLowerCase();
      videos = videos.filter(video => 
        video.title.toLowerCase().includes(lowerKeyword)
      );
    }

    if (tag) {
      const lowerTag = tag.toLowerCase();
      videos = videos.filter(video =>
        video.tags.some(t => t.toLowerCase() === lowerTag)
      );
    }

    if (minDuration !== undefined) {
      videos = videos.filter(video => video.duration >= minDuration);
    }

    if (maxDuration !== undefined) {
      videos = videos.filter(video => video.duration <= maxDuration);
    }

    if (videos.length === 0) {
      return res.json({
        success: false,
        message: "No video found",
        requested: {
          keyword,
          tag,
          count,
          minDuration,
          maxDuration,
          sort,
        },
        total: 0,
        results: [],
      });
    }

    switch (sort) {
      case 'title':
        videos.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'duration':
        videos.sort((a, b) => a.duration - b.duration);
        break;
      case 'random':
      default:
        videos = shuffleArray(videos);
        break;
    }

    const results = videos.slice(0, count);

    return res.json({
      success: true,
      requested: {
        keyword,
        tag,
        count,
        minDuration,
        maxDuration,
        sort,
      },
      total: results.length,
      results,
    });

  } catch (error) {
    console.error("Error in handler:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
