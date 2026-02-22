import { Events, GuildMember, TextChannel, EmbedBuilder } from 'discord.js';
import { Event } from '../types';
import { config } from '../config';

const event: Event = {
    name: Events.GuildMemberRemove,
    execute: async (member: GuildMember) => {
        if (!config.WELCOME_CHANNEL_ID) return;

        const channel = member.guild.channels.cache.get(config.WELCOME_CHANNEL_ID) as TextChannel;
        if (!channel) return;

        const embed = new EmbedBuilder()
            .setColor('#ff0000')
            .setTitle(`Adeus, ${member.user.username}... 😢`)
            .setDescription(`O membro **${member.user.tag}** acabou de sair do servidor. Esperamos que volte um dia!`)
            .setThumbnail(member.user.displayAvatarURL())
            .setTimestamp();

        try {
            await channel.send({ embeds: [embed] });
        } catch (error) {
            console.error(`Could not send goodbye message for ${member.user.tag}:`, error);
        }
    }
};

export default event;
