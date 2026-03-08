const User = require("../../database/models/User");
const shopItems = require("../../data/shopItems");
const { canBeRobbed } = require("../../utils/economy");
const { resolveUser } = require("../../utils/resolver");

module.exports = {
  name: "rob",
  aliases: ["steal"],
  async execute(message, args, client) {
    const targetUser = await resolveUser(message, args[0]);
    if (!targetUser) return message.reply("❌ Please provide a valid user mention, ID, or username to rob.");

    if (targetUser.id === message.author.id)
      return message.reply("💀 You can't rob yourself.");

    const robber = await User.findOne({ userId: message.author.id });
    const victim = await User.findOne({ userId: targetUser.id });

    if (!robber || !victim)
      return message.reply("❌ Both users must be registered.");

    if (!canBeRobbed(victim))
      return message.reply("🛡️ This user has an active **Anti-Rob Shield** perk!");

    if (victim.wallet < 500)
      return message.reply("😴 Victim is too broke to rob.");

    let successChance = 0.5;
    let maxSteal = Math.floor(victim.wallet * 0.3);
    let refundPercent = 0;

    // 🛡️ APPLY DEFENSE ITEMS
    if (victim.inventory && victim.inventory.length > 0) {
      for (let i = 0; i < victim.inventory.length; i++) {
        const invItem = victim.inventory[i];
        const shopItem = shopItems.find(item => item.id === invItem.itemId);
        if (!shopItem || shopItem.type !== "defense") continue;

        if (shopItem.effect.robChanceReduction)
          successChance -= shopItem.effect.robChanceReduction;

        if (shopItem.effect.maxLossPercent)
          maxSteal = Math.min(maxSteal, Math.floor(victim.wallet * shopItem.effect.maxLossPercent));

        if (shopItem.effect.refundLoss)
          refundPercent = Math.max(refundPercent, shopItem.effect.refundLoss);

        // 🔧 DURABILITY DAMAGE
        if (invItem.durability !== null) {
          invItem.durability -= 1;
        }
      }

      // 🧨 REMOVE BROKEN ITEMS
      victim.inventory = victim.inventory.filter(
        item => item.durability === null || item.durability > 0
      );
    }

    const success = Math.random() < successChance;

    if (!success) {
      await victim.save();
      return message.reply("🚨 Rob attempt failed! Security held strong.");
    }

    const stolen = Math.floor(Math.random() * maxSteal) + 1;
    let finalLoss = stolen;

    if (refundPercent > 0) {
      const refund = Math.floor(stolen * refundPercent);
      finalLoss -= refund;
      victim.wallet += refund;
    }

    robber.wallet += stolen;
    victim.wallet -= finalLoss;

    await robber.save();
    await victim.save();

    message.reply(
      `💰 Successful rob!\nYou stole **${stolen}** coins.\nVictim lost **${finalLoss}** after defenses.`
    );
  }
};