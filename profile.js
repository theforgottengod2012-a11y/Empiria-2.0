const User = require("../../database/models/User");
const { dataEmbed, COLORS } = require("../../utils/embeds");

module.exports = {
  name: "profile",
  aliases: ["me"],
  description: "View your futuristic user profile",
  async execute(message, args, client) {
    const user = await User.findOne({ userId: message.author.id });
    if (!user) return message.reply("❌ **ERROR**: IDENTITY_NOT_FOUND // PLEASE_REGISTER");

    const embed = dataEmbed(`${message.author.username}_IDENTITY`, [
      { name: "RESERVES", value: `💵 ${user.wallet.toLocaleString()}`, inline: true },
      { name: "VAULT", value: `🏦 ${user.bank.toLocaleString()}`, inline: true },
      { name: "RANK_LEVEL", value: `⭐ ${user.level}`, inline: true },
      { name: "DATA_XP", value: `🧠 ${user.xp}`, inline: true },
      { name: "OCCUPATION", value: `🛠 ${user.job ?? "UNEMPLOYED"}`, inline: true },
      { name: "PRESTIGE", value: `🌟 RANK ${user.prestige?.level || 0}`, inline: true },
    ], COLORS.CYAN);

    message.reply({ embeds: [embed] });
  },
};