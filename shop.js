const items = require("../../data/shopItems");
const { dataEmbed } = require("../../utils/embeds");

module.exports = {
  name: "shop",
  aliases: ["market"],
  description: "View items in the shop",
  module: "economy",

  async execute(message, args, client) {
    const categories = {};
    items.forEach((data) => {
      if (!categories[data.type]) categories[data.type] = [];
      categories[data.type].push(`ID: \`${data.id}\` | ${data.name}\nPRC: 💵 ${data.price.toLocaleString()}`);
    });

    const fields = Object.entries(categories).map(([type, list]) => ({
      name: type.toUpperCase(),
      value: list.join("\n"),
      inline: false
    }));

    message.reply({ embeds: [dataEmbed("GLOBAL_MARKET_ACCESS", fields)] });
  }
};
