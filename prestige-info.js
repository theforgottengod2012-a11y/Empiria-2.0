const User = require("../../database/models/User");

module.exports = {
  name: "prestige-info",
  description: "View your current prestige level and bonuses.",
  usage: "$prestige-info",
  async execute(message, args, client) {
    try {
      const user = await User.findOne({ userId: message.author.id });
      if (!user) return message.channel.send("You need to register first.");

      const prestigeLevel = user.prestige?.level || 0;
      const multiplier = user.prestige?.bonusMultiplier || 1;

      message.reply({
        embeds: [{
          title: "🌟 Your Prestige Profile",
          color: 0xF1C40F,
          fields: [
            { name: "Prestige Level", value: `Rank ${prestigeLevel}`, inline: true },
            { name: "Bonus Multiplier", value: `${multiplier.toFixed(1)}x Earnings`, inline: true },
            { name: "Next Perk", value: "Level 50 & $1M to Prestige again", inline: false }
          ],
          footer: { text: "Keep climbing the ranks for more power!" }
        }]
      });
    } catch (err) {
      console.error(err);
      message.channel.send("❌ Could not fetch your prestige info.");
    }
  },
};