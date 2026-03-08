const User = require("../../database/models/User");

module.exports = {
  name: "myfarm",
  async execute(message, args, client) {
    const user = await User.findOne({ userId: message.author.id });
    if (!user) return;

    message.channel.send(
      `🚜 **Your Farm**
Fields: ${user.farming.fieldsOwned}
Crops: ${user.farming.crops.length}`
    );
  },
};