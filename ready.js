module.exports = {
  name: "clientReady",
  once: true,
  execute(client) {
    console.log(`🤖 Empiria v2 online as ${client.user.tag}`);
    console.log("------------------------------------------");
    console.log("The bot is now fully connected to Discord!");
    console.log("------------------------------------------");
    
    // Start Giveaway End Checker
    require("../giveaways/end")(client);
  },
};
