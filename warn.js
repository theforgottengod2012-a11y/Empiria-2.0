const Warning = require("../../database/models/Warning");
const Case = require("../../database/models/Case");
const { getNextCaseId } = require("../../utils/caseUtils");
const { resolveUser } = require("../../utils/resolver");

module.exports = {
  name: "warn",
  description: "Warn a user",
  permissions: ["ModerateMembers"],

  async execute(message, args, client) {
    const user = await resolveUser(message, args[0]);
    if (!user) return message.reply("❌ Please provide a valid user mention, ID, or username.");

    const reason = args.slice(1).join(" ") || "No reason provided";

    let data = await Warning.findOne({
      guildId: message.guild.id,
      userId: user.id
    });

    if (!data) {
      data = new Warning({
        guildId: message.guild.id,
        userId: user.id,
        warnings: []
      });
    }

    data.warnings.push({
      moderatorId: message.author.id,
      reason
    });

    await data.save();

    const caseId = await getNextCaseId(message.guild.id);
    await Case.create({
      guildId: message.guild.id,
      caseId,
      userId: user.id,
      moderatorId: message.author.id,
      action: "WARN",
      reason
    });

    message.channel.send(
      `⚠️ **${user.tag} warned**\nReason: ${reason}\nCase #${caseId}`
    );

    // 🔥 AUTO ESCALATION
    const count = data.warnings.length;

    if (count === 3) {
      message.channel.send("⚠️ User reached **3 warnings** — consider muting.");
    }
    if (count === 5) {
      message.channel.send("🚨 User reached **5 warnings** — kick recommended.");
    }
    if (count >= 7) {
      message.channel.send("⛔ User reached **7 warnings** — ban recommended.");
    }
  }
};