# Anime Edit Videos API

A REST API endpoint that returns random anime edit videos with advanced filtering and sorting capabilities.

## 🚀 Endpoint

```
GET /api/anime
```

## 📦 Response Format

```json
{
  "success": true,
  "requested": {
    "keyword": "string | undefined",
    "tag": "string | undefined",
    "count": "number",
    "minDuration": "number | undefined",
    "maxDuration": "number | undefined",
    "sort": "random | title | duration"
  },
  "total": "number",
  "results": [
    {
      "id": "string",
      "url": "string",
      "title": "string",
      "duration": "number",
      "tags": ["string"],
      "thumbnail": "string"
    }
  ]
}
```

## 🔍 Query Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `keyword` | string | - | Case-insensitive search in video titles |
| `tag` | string | - | Filter by tag (matches ANY tag in the array) |
| `count` | number | 1 | Number of results to return |
| `minDuration` | number | - | Minimum video duration in seconds |
| `maxDuration` | number | - | Maximum video duration in seconds |
| `sort` | enum | random | Sort method: `random`, `title`, `duration` |

## 📚 Available Tags

- `gojo`, `jjk` (Jujutsu Kaisen)
- `aot`, `eren`, `levi` (Attack on Titan)
- `naruto`, `sasuke`
- `demonslayer`, `tanjiro`
- `tokyoghoul`, `kaneki`
- `onepiece`, `luffy`
- `bleach`, `ichigo`
- `mha`, `deku`
- `chainsawman`, `denji`
- `deathnote`, `light`
- `violetevergarden`
- `sukuna`
- `ghibli`, `spiritedaway`
- `evangelion`, `shinji`
- `mobpsycho`, `mob`
- `edit`, `amv`, `sad`, `action`, `epic`, `dark`, `emotional`, `psychological`, `aesthetic`

## 📖 Examples

### Get 1 random video (default)
```bash
curl "http://localhost:5000/api/anime"
```

### Get 5 videos sorted by title
```bash
curl "http://localhost:5000/api/anime?count=5&sort=title"
```

### Filter by tag
```bash
curl "http://localhost:5000/api/anime?tag=gojo&count=5"
```

### Search by keyword
```bash
curl "http://localhost:5000/api/anime?keyword=attack&count=3"
```

### Filter by duration range
```bash
curl "http://localhost:5000/api/anime?minDuration=100&maxDuration=180&count=5"
```

### Sort by duration (ascending)
```bash
curl "http://localhost:5000/api/anime?sort=duration&count=5"
```

### Combine multiple filters
```bash
curl "http://localhost:5000/api/anime?tag=sad&keyword=naruto&count=10"
```

## ❌ Error Response

When no videos match the filters:

```json
{
  "success": false,
  "message": "No video found",
  "requested": { /* parameters */ },
  "total": 0,
  "results": []
}
```

## 🎬 Database

The API includes 18 built-in anime edit videos:

1. Gojo Satoru - Infinity Domain (45s)
2. Attack on Titan - The Rumbling (120s)
3. Naruto - Sadness and Sorrow (90s)
4. Demon Slayer - Tanjiro Hinokami Kagura (60s)
5. Tokyo Ghoul - Unravel AMV (180s)
6. One Piece - Gear 5 Luffy Edit (75s)
7. Bleach - Ichigo Bankai Transformation (55s)
8. My Hero Academia - Deku 100% (65s)
9. Gojo Satoru - Hollow Purple (40s)
10. Chainsaw Man - Denji Transformation (50s)
11. Attack on Titan - Levi vs Beast Titan (95s)
12. Death Note - Light Yagami Edit (70s)
13. Violet Evergarden - Emotional AMV (150s)
14. Jujutsu Kaisen - Sukuna King of Curses (80s)
15. Naruto vs Sasuke - Final Valley (200s)
16. Spirited Away - Aesthetic Edit (110s)
17. Neon Genesis Evangelion - Psychological AMV (165s)
18. Mob Psycho 100 - ??? Mode (85s)

## 🔄 Sorting Methods

- **random**: Shuffles the array using Fisher-Yates algorithm (default)
- **title**: Alphabetical order
- **duration**: Ascending order (shortest to longest)

## 🎯 Filtering Rules

1. **keyword**: Case-insensitive substring match in title
2. **tag**: Case-insensitive exact match with ANY tag in the video's tags array
3. **duration**: Videos must fall within the range [minDuration, maxDuration]
4. All filters are applied in sequence (AND logic)
5. After filtering and sorting, returns `count` number of results

## 🚀 Deployment

### Local Development
```bash
npm install
npm run dev
```

The API will be available at `http://localhost:5000/api/anime`

### Vercel Deployment

This API is Vercel-ready with a serverless function at `/api/anime.ts`.

1. Push to GitHub
2. Import into Vercel
3. Deploy

The endpoint will be available at:
```
https://your-project.vercel.app/api/anime
```

## 🛠️ Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Validation**: Zod
- **Deployment**: Vercel-ready serverless functions

## 📝 Notes

- The API uses in-memory storage (no database required)
- All query parameters are optional
- Invalid parameters return a 400 error with details
- The API is stateless and can be easily scaled
