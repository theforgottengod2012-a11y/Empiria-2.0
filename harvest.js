const User = require("../../database/models/User");

module.exports = {
  name: "harvest",
  async execute(message, args, client) {
    const user = await User.findOne({ userId: message.author.id });
    if (!user || user.farming.crops.length === 0)
      return message.reply("❌ Nothing to harvest.");

    let profit = 0;
    user.farming.crops.forEach(c => (profit += c.quantity * 200));

    user.wallet += profit;
    user.farming.crops = [];

    await user.save();
    message.channel.send(`🌾 Harvested crops and earned ${profit}`);
  },
};