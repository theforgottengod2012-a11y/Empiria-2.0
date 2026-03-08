const Ticket = require("../database/models/Ticket");

module.exports = {
  name: "interactionCreate",
  once: false,
  async execute(interaction, client) {
    if (interaction.isButton()) {
      if (interaction.customId === "confirm_nuke") {
        if (!interaction.member.permissions.has("Administrator")) {
          return interaction.reply({ content: "❌ Permissions missing.", ephemeral: true });
        }
        const channel = interaction.channel;
        const position = channel.position;
        try {
          const newChannel = await channel.clone();
          await channel.delete();
          await newChannel.setPosition(position);
          await newChannel.send("☢️ **Channel Nuked.**");
        } catch (error) {
          console.error(error);
          if (!interaction.replied) await interaction.reply({ content: "❌ Failed to nuke.", ephemeral: true });
        }
        return;
      }
    }

    if (interaction.isChatInputCommand()) {
      const command = client.slashCommands.get(interaction.commandName);
      if (!command) return;

      try {
        await command.execute(interaction, client);
      } catch (error) {
        console.error(error);
        if (interaction.deferred || interaction.replied) {
          await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
        } else {
          await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
        }
      }
      return;
    }

    if (!interaction.isButton()) return;

    if (interaction.customId.startsWith('role_')) {
      const roleId = interaction.customId.split('_')[1];
      const role = interaction.guild.roles.cache.get(roleId);

      if (!role) {
        // Try to handle emoji as part of customId if reaction role setup uses it
        // But for now let's just ensure we handle the role correctly
        return interaction.reply({ content: '❌ Role not found on this server.', flags: [64] });
      }

      try {
        if (interaction.member.roles.cache.has(roleId)) {
          await interaction.member.roles.remove(role);
          await interaction.reply({ content: `✅ Removed the role: **${role.name}**`, flags: [64] });
        } else {
          await interaction.member.roles.add(role);
          await interaction.reply({ content: `✅ Added the role: **${role.name}**`, flags: [64] });
        }
      } catch (err) {
        console.error(err);
        await interaction.reply({ content: '❌ I do not have permission to manage this role.', flags: [64] });
      }
    }

    if (interaction.customId.startsWith("ticket_")) {
      const type = interaction.customId.split("_")[1];

      try {
        const channel = await interaction.guild.channels.create({
          name: `ticket-${interaction.user.username}`,
          type: 0,
          permissionOverwrites: [
            {
              id: interaction.guild.id,
              deny: ["ViewChannel"]
            },
            {
              id: interaction.user.id,
              allow: ["ViewChannel", "SendMessages"]
            }
          ]
        });

        await Ticket.create({
          guildId: interaction.guild.id,
          channelId: channel.id,
          userId: interaction.user.id,
          type
        });

        interaction.reply({ content: `✅ Ticket created: ${channel}`, ephemeral: true });
      } catch (err) {
        console.error(err);
        interaction.reply({ content: '❌ Failed to create ticket channel. Make sure I have "Manage Channels" permission.', ephemeral: true });
      }
    }
  },
};
