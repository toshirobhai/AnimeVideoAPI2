const axios = require('axios');

module.exports = {
  config: {
    name: "anime",
    version: "1.0",
    author: "Your Name",
    countDown: 5,
    role: 0,
    description: "Get random anime edit videos with advanced filtering",
    category: "media",
    guide: {
      en: "{pn} - Get 1 random anime video\n"
        + "{pn} <count> - Get multiple random videos\n"
        + "{pn} -tag <tag> - Filter by tag (e.g., gojo, aot, sad)\n"
        + "{pn} -keyword <text> - Search by title\n"
        + "{pn} -min <seconds> - Min duration\n"
        + "{pn} -max <seconds> - Max duration\n"
        + "{pn} -sort <type> - Sort by: random, title, duration\n\n"
        + "Examples:\n"
        + "{pn} 3 - Get 3 random videos\n"
        + "{pn} -tag gojo - Get Gojo videos\n"
        + "{pn} -tag sad -keyword naruto - Sad Naruto videos\n"
        + "{pn} 5 -sort duration - 5 videos sorted by duration"
    }
  },

  onStart: async function({ api, event, args, message }) {
    try {
      // API endpoint - change this to your deployed URL
      const API_BASE = process.env.ANIME_API_URL || 'http://localhost:5000';
      
      // Parse arguments
      let count = 1;
      let tag = null;
      let keyword = null;
      let minDuration = null;
      let maxDuration = null;
      let sort = 'random';

      // Check if first argument is a number (count)
      if (args.length > 0 && !isNaN(args[0]) && !args[0].startsWith('-')) {
        count = parseInt(args[0]);
        args.shift(); // Remove count from args
      }

      // Parse flags
      for (let i = 0; i < args.length; i++) {
        switch (args[i].toLowerCase()) {
          case '-tag':
          case '--tag':
            if (i + 1 < args.length) {
              tag = args[i + 1];
              i++;
            }
            break;
          case '-keyword':
          case '--keyword':
          case '-search':
            if (i + 1 < args.length) {
              keyword = args[i + 1];
              i++;
            }
            break;
          case '-min':
          case '--min':
          case '-minduration':
            if (i + 1 < args.length) {
              minDuration = parseInt(args[i + 1]);
              i++;
            }
            break;
          case '-max':
          case '--max':
          case '-maxduration':
            if (i + 1 < args.length) {
              maxDuration = parseInt(args[i + 1]);
              i++;
            }
            break;
          case '-sort':
          case '--sort':
            if (i + 1 < args.length) {
              sort = args[i + 1];
              i++;
            }
            break;
        }
      }

      // Build query parameters
      const params = new URLSearchParams();
      if (count) params.append('count', count);
      if (tag) params.append('tag', tag);
      if (keyword) params.append('keyword', keyword);
      if (minDuration) params.append('minDuration', minDuration);
      if (maxDuration) params.append('maxDuration', maxDuration);
      if (sort) params.append('sort', sort);

      // Send loading message
      const loadingMsg = await message.reply("🔍 Searching for anime videos...");

      // Make API request
      const response = await axios.get(`${API_BASE}/api/anime?${params.toString()}`);
      const data = response.data;

      // Check if successful
      if (!data.success || data.results.length === 0) {
        return message.reply("❌ No videos found with the specified filters. Try different search criteria!");
      }

      // Format response message
      let replyMsg = `🎬 Found ${data.total} anime video${data.total > 1 ? 's' : ''}!\n\n`;

      data.results.forEach((video, index) => {
        replyMsg += `${index + 1}. ${video.title}\n`;
        replyMsg += `   ⏱️ Duration: ${video.duration}s\n`;
        replyMsg += `   🏷️ Tags: ${video.tags.join(', ')}\n`;
        replyMsg += `   🔗 ${video.url}\n`;
        replyMsg += `   🖼️ Thumbnail: ${video.thumbnail}\n\n`;
      });

      // Add filter info if any were used
      if (tag || keyword || minDuration || maxDuration) {
        replyMsg += `\n📋 Filters used:\n`;
        if (tag) replyMsg += `• Tag: ${tag}\n`;
        if (keyword) replyMsg += `• Keyword: ${keyword}\n`;
        if (minDuration) replyMsg += `• Min duration: ${minDuration}s\n`;
        if (maxDuration) replyMsg += `• Max duration: ${maxDuration}s\n`;
      }

      // Send results
      await message.reply(replyMsg);

    } catch (error) {
      console.error('Anime command error:', error);
      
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
