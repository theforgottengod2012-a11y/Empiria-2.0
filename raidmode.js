const User = require("../../database/models/User");
const raidConfig = require("../../data/raidConfig");

module.exports = {
  name: "raidmode",
  aliases: ["raid"],
  description: "Start a server-wide raid event.",
  async execute(message, args, client) {
    const now = Date.now();

    if (raidConfig.isActive)
      return message.reply("⚠️ Raid mode is already active!");

    if (now - raidConfig.lastRaid < raidConfig.cooldown) {
      const remaining = Math.ceil((raidConfig.cooldown - (now - raidConfig.lastRaid)) / 60000);
      return message.reply(
        `⏳ **COOLDOWN ACTIVE**\nThe server is still recovering from the last raid. Try again in **${remaining} minutes**.`
      );
    }

    raidConfig.isActive = true;
    raidConfig.lastRaid = now;

    message.channel.send("💥 **RAIDMODE ACTIVATED!**\nChaos has broken out in the city! All earnings and events are boosted for the next 15 minutes. Stay active to reap rewards!");

    setTimeout(async () => {
      try {
        const users = await User.find({ lastWork: { $gt: new Date(now - raidConfig.duration) } });
        let summary = "⚡ **RAIDMODE ENDED!**\n";
        
        for (const user of users) {
          const change = Math.floor(Math.random() * 800) - 200; // -200 to +600 for active players
          if (change !== 0) {
            user.wallet = Math.max(user.wallet + change, 0);
            await user.save();
          }
        }
        
        summary += `Total of **${users.length} active players** were affected by the chaos. Check your balances!`;
        message.channel.send(summary);
      } catch (error) {
        console.error("Error during raid mode cleanup:", error);
      } finally {
        raidConfig.isActive = false;
      }
    }, raidConfig.duration);
  }
};