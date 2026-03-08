const { getUser } = require("../../utils/economy");
const { dataEmbed, COLORS } = require("../../utils/embeds");

module.exports = {
  name: "stats",
  aliases: [],
  description: "View economy analytics",
  module: "economy",
  async execute(message, args, client) {
    const user = await getUser(message.author.id);

    const embed = dataEmbed("GAMBLING_ANALYTICS", [
      { name: "WINS", value: `📈 ${user.gambling.wins}`, inline: true },
      { name: "LOSSES", value: `📉 ${user.gambling.losses}`, inline: true },
      { name: "TOTAL_GAINED", value: `💵 ${user.gambling.totalWon.toLocaleString()}`, inline: true },
      { name: "TOTAL_LOST", value: `💸 ${user.gambling.totalLost.toLocaleString()}`, inline: true },
      { name: "WIN_RATIO", value: `🎯 ${((user.gambling.wins / (user.gambling.wins + user.gambling.losses || 1)) * 100).toFixed(1)}%`, inline: true },
    ], COLORS.MAGENTA);

    message.reply({ embeds: [embed] });
  },
};