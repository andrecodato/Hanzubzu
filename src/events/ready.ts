import { Client, Events, TextChannel } from 'discord.js';
import { Event } from '../types';
import { config } from '../config';
import { REACTION_EMOJIS } from '../commands/roles/setupRoles';

// Map emoji to role ID
const EMOJI_ROLE_MAP: Record<string, string> = {
    [REACTION_EMOJIS.WARRIOR]: config.ROLES['Guerreiro'],
    [REACTION_EMOJIS.ARCHER]:  config.ROLES['Arqueiro'],
    [REACTION_EMOJIS.MAGE]:    config.ROLES['Mago'],
    [REACTION_EMOJIS.TANK]:    config.ROLES['Tank'],
    [REACTION_EMOJIS.SUPPORT]: config.ROLES['Suporte'],
};

async function syncReactionRoles(client: Client) {
    if (!config.ROLES_CHANNEL_ID || !config.ROLES_MESSAGE_ID) {
        console.log('[SYNC] ROLES_CHANNEL_ID or ROLES_MESSAGE_ID not set. Skipping role sync.');
        return;
    }

    const channel = client.channels.cache.get(config.ROLES_CHANNEL_ID) as TextChannel;
    if (!channel) {
        console.warn('[SYNC] Could not find the roles channel.');
        return;
    }

    let message;
    try {
        message = await channel.messages.fetch(config.ROLES_MESSAGE_ID);
    } catch {
        console.warn('[SYNC] Could not fetch the roles message. Make sure ROLES_MESSAGE_ID is correct.');
        return;
    }

    const guild = message.guild;
    if (!guild) return;

    console.log('[SYNC] Starting reaction role sync...');
    let added = 0, removed = 0;

    // For each emoji/role pair, collect who reacted and who has the role
    for (const [emoji, roleId] of Object.entries(EMOJI_ROLE_MAP)) {
        if (!roleId) continue;

        const reaction = message.reactions.cache.find(r => r.emoji.name === emoji);
        
        // Users who currently reacted (excluding the bot itself)
        const reactedUsers = new Set<string>();
        if (reaction) {
            const users = await reaction.users.fetch();
            users.forEach(u => { if (!u.bot) reactedUsers.add(u.id); });
        }

        // Fetch all members with this role
        const role = guild.roles.cache.get(roleId);
        if (!role) continue;

        const membersWithRole = role.members;

        // Add role to those who reacted but don't have the role
        for (const userId of reactedUsers) {
            const member = guild.members.cache.get(userId) || await guild.members.fetch(userId).catch(() => null);
            if (member && !member.roles.cache.has(roleId)) {
                await member.roles.add(roleId).catch(console.error);
                added++;
            }
        }

        // Remove role from those who have it but didn't react
        for (const [memberId, member] of membersWithRole) {
            if (!reactedUsers.has(memberId)) {
                await member.roles.remove(roleId).catch(console.error);
                removed++;
            }
        }
    }

    console.log(`[SYNC] Role sync complete! Added: ${added}, Removed: ${removed}`);
}

const event: Event = {
    name: Events.ClientReady,
    once: true,
    execute: async (clientReady: Client) => {
        console.log(`[READY] Logged in as ${clientReady.user?.tag}!`);
        console.log(`[INFO] Bot is ready to serve.`);

        // Run reaction role sync after a small delay to ensure cache is populated
        setTimeout(() => syncReactionRoles(clientReady), 3000);
    }
};

export default event;
