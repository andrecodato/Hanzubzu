import { ChatInputCommandInteraction, SlashCommandBuilder, GuildMember } from 'discord.js';
import { useQueue } from 'discord-player';
import { Command } from '../../types';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('skip')
        .setDescription('Pula a música atual.'),
    execute: async (interaction: ChatInputCommandInteraction) => {
        const member = interaction.member as GuildMember;
        if (!member.voice.channel) {
            await interaction.reply({ content: 'Você não está em um canal de voz!', ephemeral: true });
            return;
        }

        const queue = useQueue(interaction.guildId!);
        
        if (!queue || !queue.isPlaying()) {
            await interaction.reply({ content: 'Não há nenhuma música tocando no momento para pular.', ephemeral: true });
            return;
        }

        queue.node.skip();
        await interaction.reply('⏭️ Música atual pulada!');
    }
};

export default command;
