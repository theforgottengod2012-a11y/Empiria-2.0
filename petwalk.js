const User = require("../../database/models/User");

module.exports = {
  name: "petwalk",
  async execute(message, args, client) {
    const user = await User.findOne({ userId: message.author.id });
    if (!user || !user.pets.activePet)
      return message.reply("❌ Select a pet first.");

    const pet = user.pets.ownedPets.find(
      p => p.petId === user.pets.activePet
    );

    pet.exp += 20;
    if (pet.exp >= pet.level * 100) {
      pet.level++;
      pet.exp = 0;
      message.channel.send("🎉 Your pet leveled up!");
    }

    await user.save();
    message.channel.send("🐕 You walked your pet. +XP");
  },
};