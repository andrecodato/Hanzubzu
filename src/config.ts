import dotenv from 'dotenv';
dotenv.config();

export const config = {
    DISCORD_TOKEN: process.env.DISCORD_TOKEN || '',
    CLIENT_ID: process.env.CLIENT_ID || '',
    GUILD_ID: process.env.GUILD_ID || '',
    
    // Feature channels/categories
    TICKET_CATEGORY_ID: process.env.TICKET_CATEGORY_ID || '',
    TICKET_LOG_CHANNEL_ID: process.env.TICKET_LOG_CHANNEL_ID || '',
    TICKET_PANEL_CHANNEL_ID: process.env.TICKET_PANEL_CHANNEL_ID || '',
    WELCOME_CHANNEL_ID: process.env.WELCOME_CHANNEL_ID || '',
    ADMIN_COMMANDS_CHANNEL_ID: process.env.ADMIN_COMMANDS_CHANNEL_ID || '',
    SUGGESTION_CHANNEL_ID: process.env.SUGGESTION_CHANNEL_ID || '',
    ROLES_CHANNEL_ID: process.env.ROLES_CHANNEL_ID || '',
    ROLES_MESSAGE_ID: process.env.ROLES_MESSAGE_ID || '',

    // Roles map
    ROLES: {
        'Guerreiro': process.env.ROLE_WARRIOR_ID || '',
        'Arqueiro': process.env.ROLE_ARCHER_ID || '',
        'Mago': process.env.ROLE_MAGE_ID || '',
        'Tank': process.env.ROLE_TANK_ID || '',
        'Suporte': process.env.ROLE_SUPPORT_ID || '',
    },
};

// Validate that important variables are set
const requiredEnv = ['DISCORD_TOKEN', 'CLIENT_ID', 'GUILD_ID'];
for (const req of requiredEnv) {
    if (!process.env[req]) {
        console.warn(`[WARNING] Missing ${req} in .env file!`);
    }
}
