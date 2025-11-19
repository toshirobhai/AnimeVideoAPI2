const axios = require('axios');

module.exports = {
  config: {
    name: "ae",
    aliases: ["anime", "animeedit"],
    version: "1.0",
    author: "Your Name",
    countDown: 5,
    role: 0,
    description: "Get random anime edit videos",
    category: "media",
    guide: {
      en: "{pn} - Random anime edit\n"
        + "{pn} <tag> - Anime edit by tag (e.g., gojo, aot, sad)\n"
        + "{pn} <tag> <count> - Multiple edits by tag\n"
        + "{pn} <count> - Multiple random edits\n\n"
        + "Examples:\n"
        + "{pn} - 1 random edit\n"
        + "{pn} gojo - 1 Gojo edit\n"
        + "{pn} gojo 3 - 3 Gojo edits\n"
        + "{pn} sad 5 - 5 sad edits\n"
        + "{pn} 10 - 10 random edits"
    }
  },

  onStart: async function({ api, event, args, message }) {
    try {
      // API endpoint - change this to your deployed URL
      const API_BASE = process.env.ANIME_API_URL || 'http://localhost:5000';
      
      let tag = null;
      let count = 1;

      // Parse arguments
      if (args.length === 0) {
        // !ae → 1 random video
        count = 1;
      } else if (args.length === 1) {
        if (!isNaN(args[0])) {
          // !ae 5 → 5 random videos
          count = parseInt(args[0]);
        } else {
          // !ae gojo → 1 gojo video
          tag = args[0];
          count = 1;
        }
      } else if (args.length >= 2) {
        // !ae gojo 3 → 3 gojo videos
        tag = args[0];
        count = parseInt(args[1]) || 1;
      }

      // Build query parameters
      const params = new URLSearchParams();
      params.append('count', count);
      params.append('sort', 'random');
      if (tag) {
        params.append('tag', tag);
      }

      // Send loading message
      const loadingMsg = await message.reply("🔍 Searching for anime edits...");

      // Make API request
      const response = await axios.get(`${API_BASE}/api/anime?${params.toString()}`);
      const data = response.data;

      // Check if successful
      if (!data.success || data.results.length === 0) {
        return message.reply(`❌ No anime edits found${tag ? ` with tag "${tag}"` : ''}. Try a different tag!`);
      }

      // Format response message
      let replyMsg = `🎬 ${data.total} Anime Edit${data.total > 1 ? 's' : ''}${tag ? ` (${tag})` : ''}\n\n`;

      data.results.forEach((video, index) => {
        replyMsg += `${index + 1}. ${video.title}\n`;
        replyMsg += `   ⏱️ ${video.duration}s | 🏷️ ${video.tags.join(', ')}\n`;
        replyMsg += `   🔗 ${video.url}\n\n`;
      });

      // Send results
      await message.reply(replyMsg);

    } catch (error) {
      console.error('Anime edit command error:', error);
      
      if (error.response) {
        return message.reply(`❌ API Error: ${error.response.data.message || 'Failed to fetch videos'}`);
      } else if (error.request) {
        return message.reply("❌ Cannot connect to anime API. Make sure the server is running!");
      } else {
        return message.reply(`❌ Error: ${error.message}`);
      }
    }
  }
};
