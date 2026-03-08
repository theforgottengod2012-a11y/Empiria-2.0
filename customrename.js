const { getUser } = require("../../utils/economy");

module.exports = {
  name: "customrename",
  description: "Rename your custom role",
  module: "economy",
  async execute(message, args) {
    const user = await getUser(message.author.id);
    if (!user.customRole?.roleId) return message.reply("❌ You don't have a custom role.");
    
    const name = args.join(" ");
    if (!name) return message.reply("❌ Usage: `$customrename <name>`");
    
    const role = message.guild.roles.cache.get(user.customRole.roleId);
    if (!role) return message.reply("❌ Role not found.");
    
    await role.setName(name);
    message.reply(`✅ Renamed your role to **${name}**`);
  }
};
