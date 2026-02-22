import { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder, TextChannel, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../types';
import { config } from '../../config';

export const REACTION_EMOJIS = {
    WARRIOR: '⚔️',
    ARCHER: '🏹',
    MAGE: '🧙‍♂️',
    TANK: '🛡️',
    SUPPORT: '🩹'
};

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('setuproles')
        .setDescription('Envia a mensagem de seleção de cargos no canal atual.')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    execute: async (interaction: ChatInputCommandInteraction) => {
        if (config.ADMIN_COMMANDS_CHANNEL_ID && interaction.channelId !== config.ADMIN_COMMANDS_CHANNEL_ID) {
            await interaction.reply({ content: '❌ Este comando só pode ser usado no canal de comandos administrativos.', ephemeral: true });
            return;
        }

        const embed = new EmbedBuilder()
            .setColor('#2C2F33')
            .setTitle('🎭 SELEÇÃO DE CARGOS 🎭')
            .setDescription(
                'Escolha seu cargo de acordo com seu estilo de jogo.\n' +
                'Eles ajudam a organizar grupos e identificar o que cada um curte fazer no jogo.\n\n' +
                '⚔️ **Guerreiro**\n– Combate corpo a corpo, linha de frente.\n\n' +
                '🏹 **Arqueiro**\n– Combate à distância e exploração.\n\n' +
                '🧙‍♂️ **Mago**\n– Magias, estratégia e controle.\n\n' +
                '🛡️ **Tank**\n– Defesa, aguentar dano e proteger o grupo.\n\n' +
                '🩹 **Suporte**\n– Cura, buffs e ajuda ao time.\n\n' +
                '📌 **Regras rápidas:**\n' +
                '– Escolha o cargo que mais combina com você.\n' +
                '– Evite pegar vários cargos só por pegar.\n' +
                '– Se quiser trocar depois, é só pedir.\n\n' +
                'Divirta-se 🤘'
            );

        await interaction.reply({ content: 'Enviando mensagem de cargos...', ephemeral: true });

        let channel = interaction.channel as TextChannel;
        if (config.ROLES_CHANNEL_ID) {
            const fetchedChannel = interaction.client.channels.cache.get(config.ROLES_CHANNEL_ID);
            if (fetchedChannel && fetchedChannel.isTextBased()) {
                channel = fetchedChannel as TextChannel;
            }
        }

        const message = await channel.send({ embeds: [embed] });

        // Add the reactions to the message
        try {
            await message.react(REACTION_EMOJIS.WARRIOR);
            await message.react(REACTION_EMOJIS.ARCHER);
            await message.react(REACTION_EMOJIS.MAGE);
            await message.react(REACTION_EMOJIS.TANK);
            await message.react(REACTION_EMOJIS.SUPPORT);
        } catch (error) {
            console.error('Failed to add reactions:', error);
        }
    }
};

export default command;
