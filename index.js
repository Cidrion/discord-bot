const { Client, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessageReactions
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

const EMOJI_INTERDIT = "🐒";

client.on("messageReactionAdd", async (reaction, user) => {
  if (user.bot) return;

  if (reaction.partial) {
    try {
      await reaction.fetch();
    } catch {
      return;
    }
  }

  if (reaction.emoji.name === EMOJI_INTERDIT) {
    await reaction.users.remove(user.id);
  }
});

client.login(process.env.MTQ2NTM5MDE2NDcwNzY0MzQ5MQ.GzOCD_.gIbq_gCBhTGf45n9tt04o_yYnjlwkpi7E-BpbI);