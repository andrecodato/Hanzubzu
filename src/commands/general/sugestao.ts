import { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder, TextChannel } from 'discord.js';
import { Command } from '../../types';
import { config } from '../../config';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('sugestao')
        .setDescription('Envia uma sugestão para o servidor.')
        .addStringOption(option => 
            option.setName('texto')
                .setDescription('A sua sugestão detalhada para o servidor.')
                .setRequired(true)
        ),
    execute: async (interaction: ChatInputCommandInteraction) => {
        const suggestionText = interaction.options.getString('texto', true);

        let suggestionChannel;
        
        if (config.SUGGESTION_CHANNEL_ID) {
            // Try fetching the channel by the provided ID
            suggestionChannel = interaction.client.channels.cache.get(config.SUGGESTION_CHANNEL_ID) as TextChannel;
        }

        // Fallback: finding a channel named 'sugestões' or 'sugestoes'
        if (!suggestionChannel) {
            suggestionChannel = interaction.guild?.channels.cache.find(c => c.name.toLowerCase() === 'sugestões' || c.name.toLowerCase() === 'sugestoes') as TextChannel;
        }
        
        // Final Fallback: use the one where the command was called
        if (!suggestionChannel) {
            suggestionChannel = interaction.channel as TextChannel;
        }

        const embed = new EmbedBuilder()
            .setColor('#FEE75C')
            .setTitle('💡 Nova Sugestão')
            .setAuthor({ name: interaction.user.tag, iconURL: interaction.user.displayAvatarURL() })
            .setDescription(suggestionText)
            .setTimestamp()
            .setFooter({ text: `ID do Usuário: ${interaction.user.id}` });

        try {
            const msg = await suggestionChannel.send({ embeds: [embed] });
            await msg.react('👍');
            await msg.react('👎');
            
            await interaction.reply({ content: `✅ Sua sugestão foi enviada para ${suggestionChannel}!`, ephemeral: true });
        } catch (error) {
            console.error('Error sending suggestion:', error);
            await interaction.reply({ content: 'Houve um erro ao processar sua sugestão.', ephemeral: true });
        }
    }
};

export default command;
