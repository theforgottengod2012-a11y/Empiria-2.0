const { getUser } = require("../../utils/economy");

module.exports = {
  name: "customicon",
  description: "Change your custom role icon",
  module: "economy",
  async execute(message, args) {
    const user = await getUser(message.author.id);
    if (!user.customRole?.roleId) return message.reply("❌ You don't have a custom role.");
    
    const url = args[0] || message.attachments.first()?.url;
    if (!url) return message.reply("❌ Usage: `$customicon <url>` or attach an image.");
    
    const role = message.guild.roles.cache.get(user.customRole.roleId);
    if (!role) return message.reply("❌ Role not found.");
    
    if (!message.guild.features.includes('ROLE_ICONS')) return message.reply("❌ Server doesn't have enough boosts for role icons.");

    try {
      await role.setIcon(url);
      message.reply("✅ Changed your role icon!");
    } catch (e) {
      message.reply("❌ Failed to set icon. Make sure it's a valid image URL and under 256kb.");
    }
  }
};
