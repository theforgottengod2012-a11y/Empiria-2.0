const { getUser, addMoney, removeMoney, checkCooldown, applyPrestigeCoins } = require("../../utils/economy");
const globalEvent = require("../../utils/globalEvent");

const SLOT_COOLDOWN = 10 * 1000;

module.exports = {
  name: "slots",
  aliases: ["slot"],
  description: "Spin the slots and try your luck!",
  module: "economy",

  async execute(message, args, client) {
    const userId = message.author.id;
    const bet = parseInt(args[0]);
    const MAX_BET = 250000;
    if (!bet || bet <= 0 || bet > MAX_BET) return message.reply(`❌ Enter a valid bet (Max: 💵 ${MAX_BET}).`);

    const user = await getUser(userId);
    if (user.wallet < bet) return message.reply("❌ Not enough money.");

    const timeLeft = await checkCooldown(userId, "slots", SLOT_COOLDOWN);
    if (timeLeft > 0) return message.reply("⏳ Wait a few seconds before spinning again.");

    const symbols = ["🍒", "🍋", "🍊", "🍉", "⭐"];
    const spin = [
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
    ];

    let winnings = 0;
    let multiplier = 0;
    if (spin[0] === spin[1] && spin[1] === spin[2]) {
      multiplier = 3;
    } else if (spin[0] === spin[1] || spin[1] === spin[2] || spin[0] === spin[2]) {
      multiplier = 1.5;
    }

    if (multiplier > 0) {
      if (globalEvent.isActive("double_money")) multiplier *= 2;
      winnings = Math.floor(bet * multiplier);
      winnings = applyPrestigeCoins(user, winnings);
      await addMoney(userId, winnings);
    } else {
      await removeMoney(userId, bet);
    }

    message.reply({
      embeds: [
        {
          title: "🎰 Slots",
          description: spin.join(" | "),
          fields: [
            { name: "Bet", value: `💵 ${bet}`, inline: true },
            { name: "Result", value: winnings > 0 ? `🎉 You won ${winnings}${globalEvent.isActive("double_money") ? " (x2 EVENT!)" : ""}` : "💀 You lost", inline: true },
          ],
          color: winnings > 0 ? 0x57f287 : 0xed4245,
        },
      ],
    });
  },
};