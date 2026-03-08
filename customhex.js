const { getUser } = require("../../utils/economy");

module.exports = {
  name: "customhex",
  description: "Change your custom role color",
  module: "economy",
  async execute(message, args) {
    const user = await getUser(message.author.id);
    if (!user.customRole?.roleId) return message.reply("❌ You don't have a custom role.");
    
    const hex = args[0];
    if (!hex || !/^#[0-9A-F]{6}$/i.test(hex)) return message.reply("❌ Usage: `$customhex #FFFFFF` (must be hex code)");
    
    const role = message.guild.roles.cache.get(user.customRole.roleId);
    if (!role) return message.reply("❌ Role not found.");
    
    await role.setColor(hex);
    message.reply(`✅ Changed your role color to **${hex}**`);
  }
};
