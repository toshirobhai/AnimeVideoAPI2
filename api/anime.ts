import type { Request, Response } from "express";
import { animeQuerySchema, type AnimeVideo } from "../shared/schema";

// Built-in anime edit video database
const ANIME_VIDEOS: AnimeVideo[] = [
  {
    id: "1",
    url: "https://example.com/videos/gojo-infinity.mp4",
    title: "Gojo Satoru - Infinity Domain",
    duration: 45,
    tags: ["gojo", "jjk", "edit", "amv", "action"],
    thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400"
  },
  {
    id: "2",
    url: "https://example.com/videos/aot-rumbling.mp4",
    title: "Attack on Titan - The Rumbling",
    duration: 120,
    tags: ["aot", "eren", "edit", "sad", "epic"],
    thumbnail: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400"
  },
  {
    id: "3",
    url: "https://example.com/videos/naruto-sadness.mp4",
    title: "Naruto - Sadness and Sorrow",
    duration: 90,
    tags: ["naruto", "sad", "emotional", "amv"],
    thumbnail: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400"
  },
  {
    id: "4",
    url: "https://example.com/videos/demon-slayer-tanjiro.mp4",
    title: "Demon Slayer - Tanjiro Hinokami Kagura",
    duration: 60,
    tags: ["demonslayer", "tanjiro", "edit", "action", "amv"],
    thumbnail: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400"
  },
  {
    id: "5",
    url: "https://example.com/videos/tokyo-ghoul-unravel.mp4",
    title: "Tokyo Ghoul - Unravel AMV",
    duration: 180,
    tags: ["tokyoghoul", "kaneki", "sad", "dark", "amv"],
    thumbnail: "https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=400"
  },
  {
    id: "6",
    url: "https://example.com/videos/one-piece-luffy.mp4",
    title: "One Piece - Gear 5 Luffy Edit",
    duration: 75,
    tags: ["onepiece", "luffy", "edit", "action", "epic"],
    thumbnail: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400"
  },
  {
    id: "7",
    url: "https://example.com/videos/bleach-ichigo.mp4",
    title: "Bleach - Ichigo Bankai Transformation",
    duration: 55,
    tags: ["bleach", "ichigo", "edit", "action"],
    thumbnail: "https://images.unsplash.com/photo-1611171711912-e0be6148b467?w=400"
  },
  {
    id: "8",
    url: "https://example.com/videos/my-hero-deku.mp4",
    title: "My Hero Academia - Deku 100%",
    duration: 65,
    tags: ["mha", "deku", "edit", "action", "amv"],
    thumbnail: "https://images.unsplash.com/photo-1606600540281-1d99e1a8f0ba?w=400"
  },
  {
    id: "9",
    url: "https://example.com/videos/gojo-hollow-purple.mp4",
    title: "Gojo Satoru - Hollow Purple",
    duration: 40,
    tags: ["gojo", "jjk", "edit", "action"],
    thumbnail: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400"
  },
  {
    id: "10",
    url: "https://example.com/videos/chainsaw-man.mp4",
    title: "Chainsaw Man - Denji Transformation",
    duration: 50,
    tags: ["chainsawman", "denji", "edit", "action", "dark"],
    thumbnail: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400"
  },
  {
    id: "11",
    url: "https://example.com/videos/aot-levi.mp4",
    title: "Attack on Titan - Levi vs Beast Titan",
    duration: 95,
    tags: ["aot", "levi", "edit", "action", "epic"],
    thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400"
  },
  {
    id: "12",
    url: "https://example.com/videos/death-note.mp4",
    title: "Death Note - Light Yagami Edit",
    duration: 70,
    tags: ["deathnote", "light", "edit", "dark", "psychological"],
    thumbnail: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400"
  },
  {
    id: "13",
    url: "https://example.com/videos/violet-evergarden.mp4",
    title: "Violet Evergarden - Emotional AMV",
    duration: 150,
    tags: ["violetevergarden", "sad", "emotional", "amv"],
    thumbnail: "https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=400"
  },
  {
    id: "14",
    url: "https://example.com/videos/sukuna-edit.mp4",
    title: "Jujutsu Kaisen - Sukuna King of Curses",
    duration: 80,
    tags: ["jjk", "sukuna", "edit", "dark", "action"],
    thumbnail: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400"
  },
  {
    id: "15",
    url: "https://example.com/videos/naruto-vs-sasuke.mp4",
    title: "Naruto vs Sasuke - Final Valley",
    duration: 200,
    tags: ["naruto", "sasuke", "edit", "epic", "sad", "amv"],
    thumbnail: "https://images.unsplash.com/photo-1611171711912-e0be6148b467?w=400"
  },
  {
    id: "16",
    url: "https://example.com/videos/spirited-away.mp4",
    title: "Spirited Away - Aesthetic Edit",
    duration: 110,
    tags: ["ghibli", "spiritedaway", "edit", "aesthetic", "amv"],
    thumbnail: "https://images.unsplash.com/photo-1606600540281-1d99e1a8f0ba?w=400"
  },
  {
    id: "17",
    url: "https://example.com/videos/evangelion.mp4",
    title: "Neon Genesis Evangelion - Psychological AMV",
    duration: 165,
    tags: ["evangelion", "shinji", "edit", "psychological", "dark"],
    thumbnail: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400"
  },
  {
    id: "18",
    url: "https://example.com/videos/mob-psycho.mp4",
    title: "Mob Psycho 100 - ??? Mode",
    duration: 85,
    tags: ["mobpsycho", "mob", "edit", "action", "epic"],
    thumbnail: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400"
  }
];

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function handler(req: Request, res: Response) {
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

    let videos = [...ANIME_VIDEOS];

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
