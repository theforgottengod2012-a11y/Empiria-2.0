const { getUser, addMoney, removeMoney, checkCooldown } = require("../../utils/economy");
const ROULETTE_COOLDOWN = 10 * 1000;

module.exports = {
  name: "roulette",
  aliases: ["r"],
  description: "Bet on a roulette color: red, black, green",
  module: "economy",

  async execute(message, args, client) {
    const userId = message.author.id;
    const bet = parseInt(args[1]);
    const MAX_BET = 250000;
    const choice = args[0]?.toLowerCase();
    if (!bet || bet <= 0 || bet > MAX_BET || !choice || !["red","black","green"].includes(choice)) return message.reply(`❌ Usage: \`$roulette <red|black|green> <amount>\` (Max: 💵 ${MAX_BET})`);

    const user = await getUser(userId);
    if (user.wallet < bet) return message.reply("❌ Not enough money.");

    const timeLeft = await checkCooldown(userId, "roulette", ROULETTE_COOLDOWN);
    if (timeLeft > 0) return message.reply("⏳ Wait a few seconds before playing again.");

    const colors = ["red","black","red","black","red","black","green"];
    const spin = colors[Math.floor(Math.random() * colors.length)];

    let winnings = 0;
    if (choice === spin) {
      winnings = spin === "green" ? bet * 14 : bet * 2;
      await addMoney(userId, winnings);
    } else {
      await removeMoney(userId, bet);
    }

    message.reply({
      embeds: [
        { title: "🎡 Roulette", color: winnings>0?0x57f287:0xed4245,
          fields: [
            {name:"Your choice", value: choice, inline:true},
            {name:"Result", value: spin, inline:true},
            {name:"Winnings", value: winnings>0?`💵 ${winnings}`:"💀 Lost", inline:true}
          ]
        }
      ]
    });
  }
};
