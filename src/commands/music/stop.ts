import { ChatInputCommandInteraction, SlashCommandBuilder, GuildMember } from 'discord.js';
import { useQueue } from 'discord-player';
import { Command } from '../../types';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('stop')
        .setDescription('Para a música e limpa a fila.'),
    execute: async (interaction: ChatInputCommandInteraction) => {
        const member = interaction.member as GuildMember;
        if (!member.voice.channel) {
            await interaction.reply({ content: 'Você não está em um canal de voz!', ephemeral: true });
            return;
        }

        const queue = useQueue(interaction.guildId!);
        
        if (!queue || !queue.isPlaying()) {
            await interaction.reply({ content: 'Não há nenhuma música tocando no momento.', ephemeral: true });
            return;
        }

        queue.delete();
        await interaction.reply('🛑 Música parada e fila limpa!');
    }
};

export default command;
