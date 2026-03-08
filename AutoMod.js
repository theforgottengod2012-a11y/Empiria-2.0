const mongoose = require("mongoose");

module.exports = mongoose.model("AutoMod", new mongoose.Schema({
  guildId: String,
  enabled: { type: Boolean, default: false },
  profanity: Boolean,
  spam: Boolean,
  links: Boolean,
  caps: Boolean,
  invites: { type: Boolean, default: false },
  emojis: { type: Boolean, default: false },
  raid: { type: Boolean, default: false },
  logs: { type: String, default: null },
  punishment: {
    type: String,
    default: "warn"
  },
  autoRole: { type: String, default: null },
}));
