import { ChatInputCommandInteraction, SlashCommandBuilder, GuildMember } from 'discord.js';
import { useMainPlayer } from 'discord-player';
import { Command } from '../../types';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('play')
        .setDescription('Toca uma música ou adiciona à fila.')
        .addStringOption(option => 
            option.setName('query')
                .setDescription('O nome ou link da música')
                .setRequired(true)
        ),
    execute: async (interaction: ChatInputCommandInteraction) => {
        const player = useMainPlayer();
        const member = interaction.member as GuildMember;
        const channel = member.voice.channel;

        if (!channel) {
            await interaction.reply({ content: 'Você não está em um canal de voz!', ephemeral: true });
            return;
        }

        const query = interaction.options.get('query')?.value as string;

        await interaction.deferReply();

        try {
            const { track } = await player.play(channel, query, {
                nodeOptions: {
                    metadata: interaction
                }
            });

            await interaction.followUp(`🎶 Adicionado à fila: **${track.title}**`);
        } catch (e) {
            console.error(e);
            await interaction.followUp(`❌ Erro ao tentar tocar a música.`);
        }
    }
};

export default command;
