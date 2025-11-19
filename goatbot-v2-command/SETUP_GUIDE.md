# Quick Setup Guide - GoatBot V2 Anime Command

## 🚀 5-Minute Setup

### Step 1: Prerequisites

Make sure you have:
- ✅ GoatBot V2 installed and running
- ✅ Your anime API running (locally or deployed)
- ✅ Node.js and npm installed

### Step 2: Install Dependencies

In your GoatBot V2 root directory:

```bash
npm install axios
```

### Step 3: Copy the Command

Copy `anime.js` to your GoatBot V2's `scripts/cmds/` folder:

```bash
# If you're in the same directory as anime.js
cp anime.js /path/to/your/GoatBot-V2/scripts/cmds/
```

Or manually:
1. Open `anime.js` in this folder
2. Copy the entire contents
3. Create a new file: `GoatBot-V2/scripts/cmds/anime.js`
4. Paste the contents

### Step 4: Configure API URL

**Option A: Environment Variable (Recommended)**

```bash
# Linux/Mac
export ANIME_API_URL=http://localhost:5000

# Windows CMD
set ANIME_API_URL=http://localhost:5000

# Windows PowerShell
$env:ANIME_API_URL="http://localhost:5000"
```

**Option B: Edit the File**

Open `scripts/cmds/anime.js` and change line 27:

```javascript
// Change this line:
const API_BASE = process.env.ANIME_API_URL || 'http://localhost:5000';

// To your API URL:
const API_BASE = 'https://your-api.vercel.app';
```

### Step 5: Restart GoatBot V2

```bash
# Stop the bot (Ctrl+C if running)
# Then start it again
npm start
```

### Step 6: Test It!

In Facebook Messenger, send:

```
anime
```

You should get a random anime video!

## 🎯 Quick Test Commands

Try these to verify everything works:

```
anime
anime 3
anime -tag gojo
anime -keyword naruto
anime -tag sad 5
```

## 🔧 Troubleshooting

### "Cannot connect to anime API"

**Check 1:** Is your API running?
```bash
curl http://localhost:5000/api/anime
```

**Check 2:** Is the URL correct in anime.js?

**Check 3:** Can GoatBot reach the API?
- If API is on `localhost` and GoatBot is on a server, use the server's IP instead
- Example: `http://192.168.1.100:5000` instead of `http://localhost:5000`

### Command doesn't show up

**Check 1:** File location correct?
```
GoatBot-V2/
  scripts/
    cmds/
      anime.js  ← Should be here
```

**Check 2:** File name correct?
- Must be `anime.js`
- NOT `anime.eg.js` (files ending in .eg.js are ignored)

**Check 3:** Restart the bot
```bash
# Stop with Ctrl+C, then:
npm start
```

### "Module not found: axios"

Install axios:
```bash
npm install axios
```

## 🌐 Using with Deployed API

If you deployed your API to Vercel:

1. Get your Vercel URL (e.g., `https://my-anime-api.vercel.app`)

2. Edit `scripts/cmds/anime.js`:
   ```javascript
   const API_BASE = 'https://my-anime-api.vercel.app';
   ```

3. Restart GoatBot V2

Done! Now your bot uses the deployed API.

## 📱 Example Usage in Messenger

**User:** `anime`
**Bot:** 
```
🎬 Found 1 anime video!

1. Naruto - Sadness and Sorrow
   ⏱️ Duration: 90s
   🏷️ Tags: naruto, sad, emotional, amv
   🔗 https://example.com/videos/naruto-sadness.mp4
   🖼️ Thumbnail: https://images.unsplash.com/...
```

**User:** `anime -tag gojo 3`
**Bot:**
```
🎬 Found 2 anime videos!

1. Gojo Satoru - Infinity Domain
   ⏱️ Duration: 45s
   🏷️ Tags: gojo, jjk, edit, amv, action
   ...

2. Gojo Satoru - Hollow Purple
   ⏱️ Duration: 40s
   🏷️ Tags: gojo, jjk, edit, action
   ...

📋 Filters used:
• Tag: gojo
```

## 🎓 Next Steps

- Read `README.md` for all available commands and options
- Customize the response format in `anime.js`
- Adjust cooldown and permissions as needed
- Add your own features!

## 📞 Need Help?

1. Check the main API README for API issues
2. Check GoatBot V2 docs for bot issues: https://github.com/ntkhang03/Goat-Bot-V2
3. Verify axios is installed: `npm list axios`
4. Check console logs for errors

---

**That's it! You're ready to share anime videos with your friends! 🎉**
