const User = require("../../database/models/User");

module.exports = {
  name: "farmfieldbuy",
  async execute(message, args, client) {
    const user = await User.findOne({ userId: message.author.id });
    if (!user) return;

    if (user.wallet < 3000)
      return message.reply("💸 Not enough money.");

    user.wallet -= 3000;
    user.farming.fieldsOwned += 1;
    await user.save();

    message.channel.send("🌱 You bought a farm field!");
  },
};