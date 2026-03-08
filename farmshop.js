module.exports = {
  name: "farmshop",
  description: "See farming shop",
  execute(client, message, args) {
    const shopEmbed = {
      title: "🌾 Farming Shop",
      description: `
💰 Buy seeds:
- Carrot Seed: 50 coins
- Potato Seed: 70 coins
- Wheat Seed: 100 coins
      `,
      color: 0x00ff00,
    };
    message.channel.send({ embeds: [shopEmbed] });
  },
};
