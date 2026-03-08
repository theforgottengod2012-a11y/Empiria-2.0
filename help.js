const { EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, ComponentType } = require("discord.js");
const { futuristicEmbed, dataEmbed, COLORS } = require("../../utils/embeds");

module.exports = {
  name: "help",
  aliases: ["h"],
  description: "Access the system command database",
  usage: "$help [command/module]",
  execute: async (message, args, client) => {
    const query = args[0]?.toLowerCase();

    // 1. Single Command or Module Detail view
    if (query) {
      // Check if it's a command
      const cmd = client.commands.get(query) || client.commands.find(c => c.aliases && c.aliases.includes(query));
      if (cmd) {
        const fields = [
          { name: "DESCRIPTION", value: cmd.description || "NO_DATA", inline: false },
          { name: "USAGE", value: `\`${cmd.usage || `$${cmd.name}`}\``, inline: true },
          { name: "ALIASES", value: cmd.aliases?.join(", ") || "NONE", inline: true }
        ];
        return message.reply({ embeds: [dataEmbed(`COMMAND_DOCUMENTATION: ${cmd.name}`, fields, COLORS.BLUE)] });
      }

      // Check if it's a module
      const moduleCmds = [...client.commands.values()].filter(c => c.module?.toLowerCase() === query);
      if (moduleCmds.length > 0) {
        const cmdList = moduleCmds.map(c => `\`${c.name}\``).join(", ");
        return message.reply({ 
          embeds: [dataEmbed(`MODULE_PROTOCOLS: ${query.toUpperCase()}`, [{ name: "COMMANDS", value: cmdList.substring(0, 1024) }], COLORS.CYAN)] 
        });
      }

      return message.reply({ embeds: [futuristicEmbed("QUERY_ERROR", `IDENTIFIER_NOT_RECOGNIZED: ${query.toUpperCase()}`, COLORS.ERROR)] });
    }

    // 2. Main Help View with Select Menu
    const fs = require("fs");
    const path = require("path");
    const categories = {};
    
    // Load existing commands into categories
    [...client.commands.values()].forEach(cmd => {
      const moduleName = cmd.module || "SYSTEM";
      if (!categories[moduleName]) categories[moduleName] = [];
      categories[moduleName].push(`\`${cmd.name}\``);
    });

    const selectMenu = new StringSelectMenuBuilder()
      .setCustomId('help_category_select')
      .setPlaceholder('SELECT_MODULE_PROTOCOL')
      .addOptions(
        Object.keys(categories).sort().map(cat => 
          new StringSelectMenuOptionBuilder()
            .setLabel(`${cat.toUpperCase()} PROTOCOLS`)
            .setDescription(`Access ${categories[cat].length} commands in ${cat}`)
            .setValue(cat.toLowerCase())
        )
      );

    const row = new ActionRowBuilder().addComponents(selectMenu);

    const mainFields = Object.keys(categories).sort().map(cat => ({
      name: `> ${cat.toUpperCase()}`,
      value: `\`${categories[cat].length}\` commands indexed`,
      inline: true
    }));

    const response = await message.reply({ 
      embeds: [dataEmbed("SYSTEM_CORE_INDEX", mainFields, COLORS.CYAN)
        .setDescription("Select a module from the menu below to view detailed command protocols.")
        .setFooter({ text: `Total Commands: ${client.commands.size}` })],
      components: [row]
    });

    const collector = response.createMessageComponentCollector({ 
      componentType: ComponentType.StringSelect,
      time: 60000 
    });

    collector.on('collect', async i => {
      if (i.user.id !== message.author.id) return i.reply({ content: "Unauthorized access detected.", ephemeral: true });

      const selectedModule = i.values[0];
      const moduleCmds = [...client.commands.values()].filter(c => c.module?.toLowerCase() === selectedModule);
      const cmdList = moduleCmds.map(c => `\`${c.name}\``).join(", ") || "No commands found.";

      const detailEmbed = dataEmbed(`${selectedModule.toUpperCase()}_PROTOCOL_DETAILS`, [
        { name: "STATUS", value: "ONLINE // DATA_STREAM_ACTIVE", inline: true },
        { name: "MODULE_CAPACITY", value: `\`${moduleCmds.length}\` Commands`, inline: true },
        { name: "COMMAND_LIST", value: cmdList.substring(0, 1024), inline: false }
      ], COLORS.BLUE);

      await i.update({ embeds: [detailEmbed] });
    });

    collector.on('end', () => {
      response.edit({ components: [] }).catch(() => {});
    });
  }
};