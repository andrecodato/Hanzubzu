import { ChatInputCommandInteraction, SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../types';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Lista e explica todos os comandos disponíveis no bot.'),
    execute: async (interaction: ChatInputCommandInteraction) => {
        const isAdmin = interaction.memberPermissions?.has(PermissionFlagsBits.Administrator) ?? false;

        if (isAdmin) {
            // Full admin view
            const embed = new EmbedBuilder()
                .setColor('#FF6B35')
                .setTitle('🛠️ Painel de Ajuda — Administrador')
                .setDescription('Você tem acesso a todos os comandos do servidor.')
                .addFields(
                    {
                        name: '🔧 Comandos Administrativos',
                        value: [
                            '`/setuproles` — Envia o painel de seleção de cargos no canal de cargos',
                            '`/setuptickets` — Envia o painel de suporte no canal de tickets',
                        ].join('\n'),
                    },
                    {
                        name: '🎵 Música',
                        value: [
                            '`/play <nome ou link>` — Toca uma música ou adiciona à fila',
                            '`/skip` — Pula a música atual',
                            '`/stop` — Para a música e limpa a fila',
                            '`/queue` — Mostra as músicas na fila',
                        ].join('\n'),
                    },
                    {
                        name: '🌐 Gerais',
                        value: [
                            '`/sugestao <texto>` — Envia uma sugestão para o servidor',
                            '`/help` — Mostra esta lista de comandos',
                        ].join('\n'),
                    },
                    {
                        name: '📌 Funcionamento Automático',
                        value: [
                            '🎉 **Boas-vindas** — Mensagem automática na entrada de novos membros',
                            '😢 **Despedida** — Mensagem automática quando um membro sai',
                            '🎭 **Cargos por reação** — Dá/remove cargos automaticamente ao reagir na mensagem de cargos',
                            '🔄 **Sincronização** — Ao iniciar, o bot confere se os cargos batem com as reações',
                            '📁 **Log de tickets** — Salva o histórico ao fechar um ticket',
                        ].join('\n'),
                    }
                )
                .setFooter({ text: 'Apenas Administradores veem esta versão completa.' });

            await interaction.reply({ embeds: [embed], ephemeral: true });
        } else {
            // Player view
            const embed = new EmbedBuilder()
                .setColor('#FFE75E')
                .setTitle('📚 Comandos do Servidor')
                .setDescription('Aqui estão os comandos disponíveis para você:')
                .addFields(
                    {
                        name: '🎵 Música',
                        value: [
                            '`/play <nome ou link>` — Toca uma música ou adiciona à fila',
                            '`/skip` — Pula a música atual',
                            '`/stop` — Para a música e limpa a fila',
                            '`/queue` — Mostra as músicas na fila',
                        ].join('\n'),
                    },
                    {
                        name: '🌐 Gerais',
                        value: [
                            '`/sugestao <texto>` — Envia uma sugestão para o servidor',
                            '`/help` — Mostra esta lista de comandos',
                        ].join('\n'),
                    },
                    {
                        name: '🎫 Suporte',
                        value: '`/suporte` — Abre um ticket privado com a Staff do servidor',
                    },
                    {
                        name: '🎭 Cargos',
                        value: `Acesse o canal de cargos e reaja com os emojis para escolher seu estilo de jogo:\n⚔️ Guerreiro · 🏹 Arqueiro · 🧙‍♂️ Mago · 🛡️ Tank · 🩹 Suporte`,
                    }
                )
                .setFooter({ text: 'Use os comandos onde precisar!' });

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};

export default command;

