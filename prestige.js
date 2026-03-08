const User = require("../../database/models/User");
const { getUser } = require("../../utils/economy");

module.exports = {
  name: "prestige",
  description: "Reset your progress for exclusive prestige bonuses.",
  usage: "$prestige",
  async execute(message, args, client) {
    try {
      const user = await User.findOne({ userId: message.author.id });
      if (!user) return message.channel.send("You need to register first.");

      const reqLevel = 50; // minimum level to prestige
      const reqCoins = 1000000; // minimum coins required

      const totalCoins = (user.wallet || 0) + (user.bank || 0);

      if (user.level < reqLevel || totalCoins < reqCoins) {
        return message.channel.send(
          `❌ **Prestige Requirements Not Met**\n` +
          `• Level: ${user.level}/${reqLevel}\n` +
          `• Total Coins: ${totalCoins.toLocaleString()}/${reqCoins.toLocaleString()}\n` +
          `Reach these milestones to unlock exclusive bonuses!`
        );
      }

      // Confirmation step
      message.channel.send(`⚠️ **PRESTIGE CONFIRMATION**\nAre you sure you want to prestige? This will reset your coins, XP, level, and jobs. Type **"yes"** to confirm.`);

      const filter = m => m.author.id === message.author.id && m.content.toLowerCase() === "yes";
      const collected = await message.channel.awaitMessages({ filter, max: 1, time: 30000, errors: ["time"] }).catch(() => null);
      if (!collected) return message.channel.send("Prestige cancelled.");

      // Perform prestige
      user.wallet = 500; // reset starting money
      user.bank = 0;
      user.xp = 0;
      user.level = 1;
      user.job = null;

      // Increase prestige level
      user.prestige.level += 1;
      user.prestige.bonusMultiplier = 1 + (user.prestige.level * 0.1); // 10% bonus per prestige

      await user.save();

      message.channel.send(`🎉 **CONGRATULATIONS!** You are now **Prestige Level ${user.prestige.level}**.\nYou now earn **${user.prestige.bonusMultiplier.toFixed(1)}x** coins & XP from now on!`);
    } catch (err) {
      console.error(err);
      message.channel.send("❌ Something went wrong while trying to prestige.");
    }
  },
};