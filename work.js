const axios = require('axios');
  const { User } = require('../../database/models/User');

  module.exports = {
    name: "work",
    description: "Work to earn money by answering trivia",
    async execute(message, args, client) {
      let user = await User.findOne({ userId: message.author.id });
      if (!user) user = new User({ userId: message.author.id });

      const job = user.job || "Freelancer";
      const res = await axios.get('https://opentdb.com/api.php?amount=1&type=multiple');
      const trivia = res.data.results[0];
      
      await message.reply(`**Job: ${job}**\n${trivia.question}\nReact with the correct answer!`);
      // Logic for shifts and online trivia rewards...
      user.shifts = (user.shifts || 0) + 1;
      await user.save();
    }
  };