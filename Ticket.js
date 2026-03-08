const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  guildId: String,
  channelId: String,
  userId: String,
  type: String,
  open: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Ticket", ticketSchema);
