# GoatBot V2 - Anime Command

A GoatBot V2 command module that integrates with the Anime Edit Videos API.

## 📦 Installation

1. **Install axios** (if not already installed):
   ```bash
   npm install axios
   ```

2. **Copy the command file**:
   - Copy `anime.js` to your GoatBot V2's `scripts/cmds/` folder

3. **Configure the API URL**:
   - Set the `ANIME_API_URL` environment variable, or
   - Edit the `API_BASE` constant in `anime.js` to point to your API

4. **Restart GoatBot V2**:
   - The command will be automatically loaded

## 🎮 Usage

### Basic Commands

```
anime
```
Get 1 random anime video

```
anime 3
```
Get 3 random anime videos

### Filter by Tag

```
anime -tag gojo
```
Get Gojo-related videos

```
anime -tag sad 5
```
Get 5 sad anime videos

### Search by Keyword

```
anime -keyword attack
```
Search for "attack" in video titles

```
anime -keyword naruto 3
```
Get 3 Naruto-related videos

### Duration Filters

```
anime -min 100 -max 180
```
Get videos between 100-180 seconds

```
anime -min 60 5
```
Get 5 videos longer than 60 seconds

### Sorting

```
anime 5 -sort title
```
Get 5 videos sorted alphabetically

```
anime 10 -sort duration
```
Get 10 videos sorted by duration (shortest first)

### Combined Filters

```
anime -tag sad -keyword naruto 5
```
Get 5 sad Naruto videos

```
anime 3 -tag gojo -sort duration
```
Get 3 Gojo videos sorted by duration

```
anime -tag action -min 60 -max 120 10 -sort title
```
Get 10 action videos (60-120s) sorted alphabetically

## 🏷️ Available Tags

**Anime Series:**
- `gojo`, `jjk` - Jujutsu Kaisen
- `aot`, `eren`, `levi` - Attack on Titan
- `naruto`, `sasuke` - Naruto
- `demonslayer`, `tanjiro` - Demon Slayer
- `tokyoghoul`, `kaneki` - Tokyo Ghoul
- `onepiece`, `luffy` - One Piece
- `bleach`, `ichigo` - Bleach
- `mha`, `deku` - My Hero Academia
- `chainsawman`, `denji` - Chainsaw Man
- `deathnote`, `light` - Death Note
- `violetevergarden` - Violet Evergarden
- `sukuna` - JJK Sukuna
- `ghibli`, `spiritedaway` - Studio Ghibli
- `evangelion`, `shinji` - Neon Genesis Evangelion
- `mobpsycho`, `mob` - Mob Psycho 100

**Video Types:**
- `edit` - Anime edits
- `amv` - Anime Music Videos
- `sad` - Emotional/sad videos
- `action` - Action-packed videos
- `epic` - Epic moments
- `dark` - Dark/psychological content
- `emotional` - Emotional content
- `psychological` - Psychological themes
- `aesthetic` - Aesthetic edits

## 🔧 Configuration

### Change API URL

**Method 1: Environment Variable**
```bash
export ANIME_API_URL=https://your-api.vercel.app
```

**Method 2: Edit the file**
```javascript
const API_BASE = 'https://your-api.vercel.app';
```

### Adjust Cooldown

In `anime.js`, change the `countDown` value:
```javascript
config: {
  countDown: 5,  // Seconds between uses
  // ...
}
```

### Change Permission Level

```javascript
config: {
  role: 0,  // 0 = everyone, 1 = group admin, 2 = bot admin
  // ...
}
```

## 📝 Command Flags

| Flag | Aliases | Description | Example |
|------|---------|-------------|---------|
| `-tag` | `--tag` | Filter by tag | `-tag gojo` |
| `-keyword` | `--keyword`, `-search` | Search in title | `-keyword attack` |
| `-min` | `--min`, `-minduration` | Minimum duration (seconds) | `-min 100` |
| `-max` | `--max`, `-maxduration` | Maximum duration (seconds) | `-max 180` |
| `-sort` | `--sort` | Sort method: random, title, duration | `-sort title` |

## 💡 Examples

### Get Random Videos
```
anime
anime 5
anime 10 -sort random
```

### Search Specific Anime
```
anime -tag gojo
anime -keyword "attack on titan"
anime -tag naruto -keyword sasuke
```

### Filter by Duration
```
anime -min 120          # Videos longer than 2 minutes
anime -max 60           # Videos shorter than 1 minute
anime -min 90 -max 150  # Videos between 1.5-2.5 minutes
```

### Sorted Results
```
anime 10 -sort title     # Alphabetical
anime 5 -sort duration   # Shortest to longest
anime 3 -sort random     # Random shuffle
```

### Complex Queries
```
anime -tag sad -keyword naruto 5 -sort title
anime -tag action -min 60 10 -sort duration
anime -tag gojo -max 60 3
```

## 🎯 Response Format

The bot will reply with:
- Video title
- Duration in seconds
- Tags
- Video URL
- Thumbnail URL
- Applied filters (if any)

Example response:
```
🎬 Found 2 anime videos!

1. Gojo Satoru - Infinity Domain
   ⏱️ Duration: 45s
   🏷️ Tags: gojo, jjk, edit, amv, action
   🔗 https://example.com/videos/gojo-infinity.mp4
   🖼️ Thumbnail: https://images.unsplash.com/...

2. Gojo Satoru - Hollow Purple
   ⏱️ Duration: 40s
   🏷️ Tags: gojo, jjk, edit, action
   🔗 https://example.com/videos/gojo-hollow-purple.mp4
   🖼️ Thumbnail: https://images.unsplash.com/...

📋 Filters used:
• Tag: gojo
```

## 🐛 Troubleshooting

### "Cannot connect to anime API"
- Check if the API server is running
- Verify the `ANIME_API_URL` is correct
- Ensure the API is accessible from your network

### "No videos found"
- Try different search criteria
- Check if your filters are too restrictive
- Verify tag names are correct (case-insensitive)

### Command not loading
- Ensure `anime.js` is in `scripts/cmds/` folder
- Check the file doesn't end in `.eg.js`
- Restart GoatBot V2
- Check console for errors

## 📚 Related Files

- **API Documentation**: See main README.md for API details
- **GoatBot V2 Docs**: https://github.com/ntkhang03/Goat-Bot-V2

## 👤 Author

Created for GoatBot V2 integration with the Anime Edit Videos API.

## 📄 License

Same as GoatBot V2 - for personal use only. No commercial, political, or 18+ content.
