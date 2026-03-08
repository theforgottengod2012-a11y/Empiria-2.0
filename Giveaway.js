const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Giveaway",
  new mongoose.Schema({
    guildId: String,
    channelId: String,
    messageId: String,
    prize: String,
    winners: Number,
    endsAt: Number,
    entries: [String],
    ended: { type: Boolean, default: false },
    weightType: { type: String, default: "none" } 
  })
);
