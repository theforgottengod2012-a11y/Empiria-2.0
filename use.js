const items = require("../../data/shopItems");
const { getUser } = require("../../utils/economy");

module.exports = {
  name: "use",
  aliases: ["consume"],
  module: "economy",

  async execute(message, args, client) {
    const index = parseInt(args[0]) - 1;
    if (isNaN(index)) return message.reply("❌ Use item number from inventory.");

    const user = await getUser(message.author.id);
    const invItem = user.inventory[index];
    if (!invItem) return message.reply("❌ Item not found.");

    const item = items.find(i => i.id === invItem.itemId);
    if (!item) return message.reply("❌ Item definition not found.");

    // 🎭 PING REACTORS
    if (invItem.itemId === "ping_reaction") {
      const emojis = args.slice(1);
      if (emojis.length !== 3) return message.reply("❌ Provide exactly 3 emojis. Usage: `$use <num> 🍎 🍌 🍒` ");
      user.pingEmojis = emojis;
      // Remove item after use
      user.inventory.splice(index, 1);
      await user.save();
      return message.reply(`✨ **Ping Reactors** set to: ${emojis.join(" ")}`);
    }

    // Protection/Boost logic could go here if needed
    
    await user.save();
    message.reply(`✅ Used **${item.name}**`);
  }
};
