const User = require("../../database/models/User");

module.exports = {
  name: "plant",
  async execute(message, args, client) {
    const seed = args[0];
    if (!seed) return message.reply("❌ Specify a seed.");

    const user = await User.findOne({ userId: message.author.id });
    if (!user || user.farming.fieldsOwned < 1)
      return message.reply("❌ You have no fields.");

    user.farming.crops.push({ cropId: seed, quantity: 1 });
    await user.save();

    message.channel.send(`🌾 You planted **${seed}**`);
  },
};