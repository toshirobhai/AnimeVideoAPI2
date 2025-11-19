# GoatBot V2 - Anime Edit Command Usage

## 🎮 Command: `!ae`

Simple command to get anime edit videos!

## 📖 Usage

### Get Random Anime Edit
```
!ae
```
Returns 1 random anime edit

### Get Specific Anime Edit by Tag
```
!ae gojo
!ae naruto
!ae sad
!ae aot
```
Returns 1 anime edit matching the tag

### Get Multiple Edits by Tag
```
!ae gojo 3
!ae sad 5
!ae naruto 10
```
Returns multiple anime edits matching the tag

### Get Multiple Random Edits
```
!ae 5
!ae 10
!ae 20
```
Returns multiple random anime edits

## 🏷️ Available Tags

**Popular Anime Characters:**
- `gojo` - Gojo Satoru (JJK)
- `naruto` - Naruto
- `sasuke` - Sasuke
- `eren` - Eren (AOT)
- `levi` - Levi (AOT)
- `deku` - Deku (MHA)
- `luffy` - Luffy (One Piece)
- `ichigo` - Ichigo (Bleach)
- `tanjiro` - Tanjiro (Demon Slayer)
- `kaneki` - Kaneki (Tokyo Ghoul)
- `denji` - Denji (Chainsaw Man)
- `sukuna` - Sukuna (JJK)
- `light` - Light Yagami (Death Note)
- `mob` - Mob (Mob Psycho 100)

**Anime Series:**
- `jjk` - Jujutsu Kaisen
- `aot` - Attack on Titan
- `mha` - My Hero Academia
- `onepiece` - One Piece
- `bleach` - Bleach
- `demonslayer` - Demon Slayer
- `tokyoghoul` - Tokyo Ghoul
- `chainsawman` - Chainsaw Man
- `deathnote` - Death Note
- `naruto` - Naruto series
- `violetevergarden` - Violet Evergarden
- `ghibli` - Studio Ghibli
- `spiritedaway` - Spirited Away
- `evangelion` - Neon Genesis Evangelion
- `mobpsycho` - Mob Psycho 100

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

## 💡 Examples

```
User: !ae
Bot: 🎬 1 Anime Edit
     1. Naruto - Sadness and Sorrow
        ⏱️ 90s | 🏷️ naruto, sad, emotional, amv
        🔗 https://example.com/...

User: !ae gojo
Bot: 🎬 1 Anime Edit (gojo)
     1. Gojo Satoru - Infinity Domain
        ⏱️ 45s | 🏷️ gojo, jjk, edit, amv, action
        🔗 https://example.com/...

User: !ae gojo 3
Bot: 🎬 2 Anime Edits (gojo)
     1. Gojo Satoru - Infinity Domain
        ⏱️ 45s | 🏷️ gojo, jjk, edit, amv, action
        🔗 https://example.com/...
     
     2. Gojo Satoru - Hollow Purple
        ⏱️ 40s | 🏷️ gojo, jjk, edit, action
        🔗 https://example.com/...

User: !ae sad 5
Bot: 🎬 5 Anime Edits (sad)
     [Returns 5 sad anime edits]

User: !ae 10
Bot: 🎬 10 Anime Edits
     [Returns 10 random anime edits]
```

## ⚡ Quick Reference

| Command | Result |
|---------|--------|
| `!ae` | 1 random edit |
| `!ae gojo` | 1 Gojo edit |
| `!ae gojo 3` | 3 Gojo edits |
| `!ae sad` | 1 sad edit |
| `!ae sad 5` | 5 sad edits |
| `!ae 10` | 10 random edits |

## 🎯 Tips

1. **Mix tags with common terms:**
   - `!ae sad` - Get emotional edits
   - `!ae action` - Get action-packed edits
   - `!ae epic` - Get epic moment edits

2. **Use character names:**
   - `!ae gojo` - Gojo-specific edits
   - `!ae eren` - Eren-specific edits
   - `!ae naruto` - Naruto-specific edits

3. **Try series tags:**
   - `!ae jjk` - Jujutsu Kaisen edits
   - `!ae aot` - Attack on Titan edits
   - `!ae mha` - My Hero Academia edits

4. **Request multiple edits:**
   - Always specify count after the tag
   - Example: `!ae gojo 5` not `!ae 5 gojo`

## 🔧 Setup

1. Copy `anime.js` to `GoatBot-V2/scripts/cmds/`
2. Install axios: `npm install axios`
3. Set API URL in environment or edit the file
4. Restart GoatBot V2

## ❓ Troubleshooting

**"No anime edits found with tag X"**
- Check if the tag name is correct
- Try using a different tag
- Some tags may have limited videos

**"Cannot connect to anime API"**
- Make sure the API server is running
- Verify the API URL is correct
- Check network connectivity

## 🎊 That's it!

Simple, fast, and easy to use! Just type `!ae` and get anime edits! 🚀
