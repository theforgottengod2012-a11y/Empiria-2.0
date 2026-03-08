const User = require("../../database/models/User");
const pets = require("../../data/pets");

module.exports = {
  name: "petbattle",
  aliases: ["pb"],
  async execute(message, args, client) {
    const target = message.mentions.users.first();
    if (!target) return message.reply("❌ Mention someone to battle.");

    if (target.id === message.author.id) return message.reply("❌ You can't battle yourself!");

    const user = await User.findOne({ userId: message.author.id });
    const enemy = await User.findOne({ userId: target.id });

    if (!user || !enemy)
      return message.reply("❌ Both users must be registered.");

    if (!user.pets.activePet || !enemy.pets.activePet)
      return message.reply("🐾 Both players need an active pet.");

    const myPet = user.pets.ownedPets.find(p => p.petId === user.pets.activePet);
    const enemyPet = enemy.pets.ownedPets.find(p => p.petId === enemy.pets.activePet);

    const myPetData = pets.find(p => p.id === myPet.petId);
    const enemyPetData = pets.find(p => p.id === enemyPet.petId);

    if (!myPetData || !enemyPetData)
        return message.reply("❌ One of the pets' data is missing.");

    const myPower =
      myPetData.baseStats.atk * myPet.level +
      myPetData.baseStats.def * 0.5;

    const enemyPower =
      enemyPetData.baseStats.atk * enemyPet.level +
      enemyPetData.baseStats.def * 0.5;

    const winner =
      myPower + Math.random() * 10 >
      enemyPower + Math.random() * 10
        ? "user"
        : "enemy";

    if (winner === "user") {
      myPet.exp += 20;
      enemyPet.exp += 8;
    } else {
      enemyPet.exp += 20;
      myPet.exp += 8;
    }

    // LEVEL UP LOGIC
    if (myPet.exp >= myPet.level * 100) {
      myPet.exp = 0;
      myPet.level++;
      message.channel.send(`🎉 **${message.author.username}'s** pet leveled up to level ${myPet.level}!`);
    }

    if (enemyPet.exp >= enemyPet.level * 100) {
      enemyPet.exp = 0;
      enemyPet.level++;
      message.channel.send(`🎉 **${target.username}'s** pet leveled up to level ${enemyPet.level}!`);
    }

    await user.save();
    await enemy.save();

    message.reply(
      `🐾 **Pet Battle Result**\n` +
      `🏆 Winner: **${winner === "user" ? message.author.username : target.username}**\n` +
      `📈 XP gained!`
    );
  }
};