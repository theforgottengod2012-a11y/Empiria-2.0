const User = require("../../database/models/User");

module.exports = {
  name: "selectpet",
  async execute(message, args, client) {
    const petId = args[0];
    const user = await User.findOne({ userId: message.author.id });

    const pet = user.pets.ownedPets.find(p => p.petId === petId);
    if (!pet) return message.reply("❌ You don't own this pet.");

    user.pets.activePet = petId;
    await user.save();

    message.channel.send(`✅ Active pet set to **${petId}**`);
  },
};