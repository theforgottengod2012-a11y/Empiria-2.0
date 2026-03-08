const { getUser } = require("../../utils/economy");
const { resolveUser } = require("../../utils/resolver");

module.exports = {
  name: "send",
  aliases: ["pay"],
  description: "Send money to another user",
  module: "economy",

  async execute(message, args, client) {
    const target = await resolveUser(message, args[0]);
    const amount = parseInt(args[1]);

    if (!target || !amount || amount <= 0)
      return message.reply("❌ Usage: `$send <@user|ID|username> <amount>`");

    const sender = await getUser(message.author.id);
    if (sender.wallet < amount)
      return message.reply("❌ You don’t have enough money.");

    const receiver = await getUser(target.id);

    sender.wallet -= amount;
    receiver.wallet += amount;

    await sender.save();
    await receiver.save();

    message.reply(`💸 Sent **${amount}** to ${target.username}`);
  },
};
