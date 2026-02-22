import { Events, GuildMember, TextChannel, EmbedBuilder } from 'discord.js';
import { Event } from '../types';
import { config } from '../config';

const event: Event = {
    name: Events.GuildMemberAdd,
    execute: async (member: GuildMember) => {
        if (!config.WELCOME_CHANNEL_ID) return;

        const channel = member.guild.channels.cache.get(config.WELCOME_CHANNEL_ID) as TextChannel;
        if (!channel) return;

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle(`Bem-vindo(a) ao Servidor, ${member.user.username}! 🎉`)
            .setDescription(`Estamos muito felizes em ter você aqui, <@${member.user.id}>! \nNão esqueça de ler as regras e escolher seus cargos.`)
            .setThumbnail(member.user.displayAvatarURL())
            .setTimestamp();

        try {
            await channel.send({ embeds: [embed] });
        } catch (error) {
            console.error(`Could not send welcome message for ${member.user.tag}:`, error);
        }
    }
};

export default event;
