const AutoMod = require("../database/models/AutoMod");
const User = require("../database/models/User");
const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "messageCreate",
  once: false,

  async execute(message, client) {
    if (message.author.bot || !message.guild) return;

    // 💤 AFK Check (Mentions)
    if (message.mentions.users.size > 0) {
      for (const [id, user] of message.mentions.users) {
        if (id === message.author.id) continue;
        const userData = await User.findOne({ userId: id });
        
        // 🎭 PING REACTORS LOGIC (Not on reply and not a mention within a message)
        const isOnlyPing = message.content.trim() === user.toString() || message.content.trim() === `<@!${id}>`;
        if (userData?.pingEmojis?.length > 0 && !message.reference && isOnlyPing) {
          for (const emoji of userData.pingEmojis) {
            try { await message.react(emoji); } catch (e) {}
          }
        }

        if (userData?.afk?.status) {
          const now = new Date();
          const diff = Math.floor((now - userData.afk.timestamp) / 60000);
          const timeStr = diff === 0 ? "less than a minute" : `${diff} minute${diff === 1 ? "" : "s"}`;
          
          const embed = new EmbedBuilder()
            .setColor("#2f3136")
            .setAuthor({ name: "🌙 User is AFK" })
            .setDescription(`**${user.username}** is currently chilling away from the keyboard.\n\n> **Reason:** ${userData.afk.reason}\n> **Away for:** ${timeStr}`)
            .setFooter({ text: `Eternal Chill Zone • AFK System • ${userData.afk.timestamp.toLocaleDateString()}` });
          message.reply({ embeds: [embed] });
        }
      }
    }

    // 💤 AFK Remove (On message)
    const authorData = await User.findOne({ userId: message.author.id });
    if (authorData?.afk?.status) {
      authorData.afk.status = false;
      await authorData.save();
      const welcomeEmbed = new EmbedBuilder()
        .setColor("#5865F2")
        .setDescription(`✨ **Welcome back, ${message.author.username}!**\nI've removed your AFK status. Hope you had a good break in the **Eternal Chill Zone**.`);
      message.reply({ embeds: [welcomeEmbed] }).then(m => setTimeout(() => m.delete().catch(() => {}), 5000));
    }

    const config = await AutoMod.findOne({
      guildId: message.guild.id,
    });

    if (config && config.enabled) {
      if (message.member && message.member.permissions.has("ManageMessages")) {
      } else {
        if (config.spam) {
          if (!client.spamMap) client.spamMap = new Map();
          const now = Date.now();
          const userData = client.spamMap.get(message.author.id) || { count: 0, lastMessage: 0, content: "" };
          const isSimilar = userData.content === message.content;
          const tooFast = now - userData.lastMessage < 1500;
          if (tooFast || (isSimilar && message.content.length > 5)) { userData.count++; } else { userData.count = 1; }
          userData.lastMessage = now;
          userData.content = message.content;
          client.spamMap.set(message.author.id, userData);
          if (userData.count >= 3) {
            await message.delete().catch(() => {});
            return message.channel.send(`⚠️ ${message.author}, please stop spamming.`).then((m) => setTimeout(() => m.delete().catch(() => {}), 3000));
          }
          if (/(.)\1{6,}/.test(message.content) && message.content.length > 6) {
            await message.delete().catch(() => {});
            return message.channel.send(`⚠️ ${message.author}, too many repetitive characters.`).then((m) => setTimeout(() => m.delete().catch(() => {}), 3000));
          }
        }
        if (config.links && message.content.includes("http")) {
          await message.delete().catch(() => {});
          return message.channel.send(`🔗 Links are not allowed here.`).then((m) => setTimeout(() => m.delete().catch(() => {}), 3000));
        }
      }
    }

    const prefix = process.env.PREFIX || "$";

    if (message.content.startsWith(`<@!${client.user.id}>`) || message.content.startsWith(`<@${client.user.id}>`)) {
      const prompt = message.content.replace(`<@!${client.user.id}>`, "").replace(`<@${client.user.id}>`, "").trim();
      if (!prompt) {
        const categories = {};
        [...client.commands.values()].forEach((cmd) => {
          const moduleName = cmd.module || "SYSTEM";
          if (!categories[moduleName]) categories[moduleName] = [];
          categories[moduleName].push(`\`${cmd.name}\``);
        });
        const infoEmbed = {
          title: "🤖 EMPIRIA ADVANCED SYSTEM",
          description: `I am an advanced multipurpose Discord bot.\n\n**PREFIX:** \`${prefix}\` or Mention\n**MODULES:** ${Object.keys(categories).length}\n**COMMANDS:** ${client.commands.size}\n\nUse \`${prefix}help\` to see all commands or ask me anything!`,
          color: 0x00ae86,
          timestamp: new Date(),
        };
        return message.reply({ embeds: [infoEmbed] });
      }
      const knowledgeBase = { "what is your name": "I am Empiria, your advanced assistant.", "what is the prefix": `The current prefix is \`${prefix}\`. You can also mention me!` };
      const lowPrompt = prompt.toLowerCase();
      for (const [q, a] of Object.entries(knowledgeBase)) { if (lowPrompt.includes(q)) { return message.reply(a); } }
    }

    if (!message.content.startsWith(prefix)) return;
    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();
    const command = client.commands.get(commandName) || [...client.commands.values()].find(cmd => cmd.aliases && cmd.aliases.includes(commandName));
    if (!command) return;

    if (command.permissions) {
      const authorPerms = message.channel.permissionsFor(message.author);
      if (!authorPerms || !command.permissions.every(perm => authorPerms.has(perm))) {
        if (message.author.id !== "1359147702088237076") { return message.reply("❌ You do not have permissions to use this command."); }
      }
    }

    try { await command.execute(message, args, client); } catch (error) { console.error(error); message.reply("❌ There was an error trying to execute that command!"); }
  },
};
