import { Client, GatewayIntentBits, Partials, Collection } from 'discord.js';
import { Player } from 'discord-player';
import { config } from './config';
import { DefaultExtractors } from '@discord-player/extractor';

// Create Discord Client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildVoiceStates,
    ],
    partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

import { loadEvents } from './handlers/eventHandler';
import { loadCommands } from './handlers/commandHandler';

// Setup Discord Player for Music
const player = new Player(client);
player.extractors.loadMulti(DefaultExtractors);

// Load modules
loadEvents(client);
loadCommands(client);

client.login(config.DISCORD_TOKEN);