import { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { useQueue } from 'discord-player';
import { Command } from '../../types';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('queue')
        .setDescription('Mostra a fila de músicas atual.'),
    execute: async (interaction: ChatInputCommandInteraction) => {
        const queue = useQueue(interaction.guildId!);
        
        if (!queue || !queue.isPlaying()) {
            await interaction.reply({ content: 'Não há nenhuma música tocando ou na fila.', ephemeral: true });
            return;
        }

        const currentTrack = queue.currentTrack;
        const tracks = queue.tracks.toArray();

        let description = `**Tocando agora:**\n🎶 ${currentTrack?.title} - ${currentTrack?.author}\n\n**Próximas na fila:**\n`;

        if (tracks.length === 0) {
            description += 'A fila está vazia.';
        } else {
            const nextTracks = tracks.slice(0, 10).map((track, i) => {
                return `${i + 1}. ${track.title} - ${track.author}`;
            }).join('\n');
            
            description += nextTracks;
            
            if (tracks.length > 10) {
                description += `\n\n... e mais ${tracks.length - 10} músicas.`;
            }
        }

        const embed = new EmbedBuilder()
            .setColor('#1DB954')
            .setTitle('Fila de Músicas')
            .setDescription(description);

        await interaction.reply({ embeds: [embed] });
    }
};

export default command;
