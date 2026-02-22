import { Events, Interaction } from 'discord.js';
import { Event } from '../types';
import { commands } from '../handlers/commandHandler';
import { config } from '../config';

const event: Event = {
    name: Events.InteractionCreate,
    once: false,
    execute: async (interaction: Interaction) => {
        if (interaction.isChatInputCommand()) {
            const command = commands.get(interaction.commandName);

            if (!command) {
                console.error(`No command matching ${interaction.commandName} was found.`);
                return;
            }

            try {
                await command.execute(interaction, interaction.client);
            } catch (error) {
                console.error(error);
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
                }
            }
        } else if (interaction.isButton()) {
            if (interaction.customId === 'open_ticket') {
                const guild = interaction.guild;
                if (!guild) return;

                const categoryId = config.TICKET_CATEGORY_ID;
                const ticketName = `ticket-${interaction.user.username}`;

                // Check if user already has a ticket open
                const existingChannel = guild.channels.cache.find(c => c.name === ticketName);
                if (existingChannel) {
                    await interaction.reply({ content: 'Você já possui um ticket aberto!', ephemeral: true });
                    return;
                }

                try {
                    const ticketChannel = await guild.channels.create({
                        name: ticketName,
                        type: 0, // GuildText
                        parent: categoryId || null,
                        permissionOverwrites: [
                            {
                                id: guild.roles.everyone.id,
                                deny: ['ViewChannel'],
                            },
                            {
                                id: interaction.user.id,
                                allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
                            }
                        ]
                    });

                    const embed = {
                        color: 0x5865F2,
                        title: `Ticket de Suporte - ${interaction.user.username}`,
                        description: 'Nossa equipe em breve irá te atender. Detalhe o seu problema abaixo.',
                    };

                    const closeBtn = {
                        type: 1, // ActionRow
                        components: [
                            {
                                type: 2, // Button
                                custom_id: 'close_ticket',
                                label: 'Fechar Ticket',
                                emoji: '🔒',
                                style: 4 // Danger
                            }
                        ]
                    };

                    await ticketChannel.send({ content: `<@${interaction.user.id}>`, embeds: [embed], components: [closeBtn as any] });
                    await interaction.reply({ content: `Seu ticket foi criado em: <#${ticketChannel.id}>`, ephemeral: true });
                } catch (error) {
                    console.error('Failed to create ticket channel:', error);
                    await interaction.reply({ content: 'Houve um erro ao criar o ticket. Tente novamente.', ephemeral: true });
                }
            } else if (interaction.customId === 'close_ticket') {
                const channel = interaction.channel;
                if (!channel || channel.type !== 0) return; // Ensure it's a TextChannel

                await interaction.reply({ content: 'Gerando log e fechando o ticket em 5 segundos...', ephemeral: true });

                const logChannelId = config.TICKET_LOG_CHANNEL_ID;
                if (logChannelId) {
                    try {
                        const logChannel = interaction.client.channels.cache.get(logChannelId);
                        if (logChannel && logChannel.isTextBased() && 'send' in logChannel) {
                            // Fetch last 100 messages (Discord limit per fetch)
                            let messages = await channel.messages.fetch({ limit: 100 });
                            messages = messages.reverse();

                            let logContent = `Log do Ticket: ${channel.name}\nFechado por: ${interaction.user.tag}\n\n`;

                            messages.forEach(msg => {
                                if (!msg.author.bot) {
                                    logContent += `[${msg.createdAt.toLocaleString('pt-BR')}] ${msg.author.tag}: ${msg.content}\n`;
                                }
                            });

                            const logBuffer = Buffer.from(logContent, 'utf-8');

                            await logChannel.send({
                                content: `Log do ticket \`${channel.name}\` fechado por **${interaction.user.tag}**.`,
                                files: [{ attachment: logBuffer, name: `${channel.name}-log.txt` }]
                            });
                        }
                    } catch (error) {
                        console.error('Failed to generate or send ticket log:', error);
                    }
                }

                setTimeout(() => channel.delete('Ticket fechado pelo usuário').catch(console.error), 5000);
            }
        }
    }
};

export default event;
