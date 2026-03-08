const items = require("../../data/shopItems");
const { getUser } = require("../../utils/economy");
const { futuristicEmbed, COLORS } = require("../../utils/embeds");

module.exports = {
  name: "inventory",
  aliases: ["inv", "bag"],
  module: "economy",
  description: "Access your digital inventory",
  async execute(message, args, client) {
    const user = await getUser(message.author.id);
    if (!user.inventory.length) {
      return message.reply({ embeds: [futuristicEmbed("STORAGE_BAY", "INVENTORY_EMPTY // NO_DATA_DETECTED", COLORS.ERROR)] });
    }

    const list = user.inventory.map((i, index) => {
      const data = items[i.item];
      return `[ID:${(index + 1).toString().padStart(2, '0')}] ${data.name.toUpperCase()} // TYPE:${data.type.toUpperCase()}`;
    }).join("\n");

    message.reply({ embeds: [futuristicEmbed("CARGO_HOLD_MANIFEST", list, COLORS.BLUE)] });
  }
};