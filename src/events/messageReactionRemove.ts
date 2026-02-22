import { Events, MessageReaction, User } from 'discord.js';
import { Event } from '../types';
import { config } from '../config';
import { REACTION_EMOJIS } from '../commands/roles/setupRoles';

const event: Event = {
    name: Events.MessageReactionRemove,
    execute: async (reaction: MessageReaction, user: User) => {
        if (user.bot) return;

        if (reaction.partial) {
            try {
                await reaction.fetch();
            } catch (error) {
                console.error('Something went wrong when fetching the reaction:', error);
                return;
            }
        }

        const message = reaction.message;
        if (!message.guild) return;

        if (message.author?.id !== message.client.user?.id) return;
        if (message.embeds.length === 0 || !message.embeds[0].title?.includes('SELEÇÃO DE CARGOS')) return;

        const emoji = reaction.emoji.name;
        let roleId = '';

        switch (emoji) {
            case REACTION_EMOJIS.WARRIOR: roleId = config.ROLES['Guerreiro']; break;
            case REACTION_EMOJIS.ARCHER: roleId = config.ROLES['Arqueiro']; break;
            case REACTION_EMOJIS.MAGE: roleId = config.ROLES['Mago']; break;
            case REACTION_EMOJIS.TANK: roleId = config.ROLES['Tank']; break;
            case REACTION_EMOJIS.SUPPORT: roleId = config.ROLES['Suporte']; break;
        }

        if (roleId) {
            try {
                const member = await message.guild.members.fetch(user.id);
                await member.roles.remove(roleId);
            } catch (error) {
                console.error(`Failed to remove role ${roleId} from user ${user.tag}:`, error);
            }
        }
    }
};

export default event;
