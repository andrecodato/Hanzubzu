import { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, TextChannel, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../types';
import { config } from '../../config';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('setuptickets')
        .setDescription('Envia o painel de suporte/tickets no canal atual.')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    execute: async (interaction: ChatInputCommandInteraction) => {
        if (config.ADMIN_COMMANDS_CHANNEL_ID && interaction.channelId !== config.ADMIN_COMMANDS_CHANNEL_ID) {
            await interaction.reply({ content: '❌ Este comando só pode ser usado no canal de comandos administrativos.', ephemeral: true });
            return;
        }

        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle('🎫 Suporte do Servidor 🎫')
            .setDescription('Precisa de ajuda com alguma coisa? Clique no botão abaixo para abrir um ticket e falar diretamente com a nossa Staff.')
            .setFooter({ text: 'Apenas a Staff e você terão acesso ao ticket.' });

        const openTicketBtn = new ButtonBuilder()
            .setCustomId('open_ticket')
            .setLabel('Abrir Ticket')
            .setEmoji('📩')
            .setStyle(ButtonStyle.Primary);

        const row = new ActionRowBuilder<ButtonBuilder>().addComponents(openTicketBtn);

        await interaction.reply({ content: 'Enviando painel de tickets...', ephemeral: true });

        let channel = interaction.channel as TextChannel;
        if (config.TICKET_PANEL_CHANNEL_ID) {
            const fetched = interaction.client.channels.cache.get(config.TICKET_PANEL_CHANNEL_ID);
            if (fetched && fetched.isTextBased()) channel = fetched as TextChannel;
        }

        await channel.send({ embeds: [embed], components: [row] });
    }
};

export default command;
