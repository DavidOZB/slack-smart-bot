const { App } = require('@slack/bolt');
const axios = require('axios');
require('dotenv').config();
 
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET
});
 
app.event('app_mention', async ({ event, say }) => {
  const userText = event.text.replace(/<@[^>]*>/, '').trim();
 
  const aiResponse = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
    model: "deepseek-chat",
    messages: [{ role: "user", content: userText }]
  }, {
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "HTTP-Referer": "https://your-slack-bot",  // required
      "X-Title": "SlackBotAI"
    }
  });
 
  const reply = aiResponse.data.choices[0].message.content;
  await say(reply);
});
 
(async () => {
  await app.start(process.env.PORT || 3000);
  console.log('⚡️ Slack AI bot running!');
})();