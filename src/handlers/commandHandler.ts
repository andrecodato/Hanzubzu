import { Client, REST, Routes } from 'discord.js';
import fs from 'fs';
import path from 'path';
import { Command } from '../types';
import { config } from '../config';

export const commands = new Map<string, Command>();

export const loadCommands = async (client: Client) => {
    const commandsArray = [];
    const commandsPath = path.join(__dirname, '../commands');
    
    if (!fs.existsSync(commandsPath)) {
        fs.mkdirSync(commandsPath, { recursive: true });
    }

    const commandFolders = fs.readdirSync(commandsPath);

    for (const folder of commandFolders) {
        // Skip files that might be directly in commands map
        const folderPath = path.join(commandsPath, folder);
        if (!fs.lstatSync(folderPath).isDirectory()) continue;

        const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.ts') || file.endsWith('.js'));
        
        for (const file of commandFiles) {
            const filePath = path.join(folderPath, file);
            const command: Command = require(filePath).default;
            
            if ('data' in command && 'execute' in command) {
                commands.set(command.data.name, command);
                commandsArray.push(command.data.toJSON());
                console.log(`[HANDLER] Loaded command: ${command.data.name}`);
            } else {
                console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
            }
        }
    }

    const rest = new REST({ version: '10' }).setToken(config.DISCORD_TOKEN);

    try {
        console.log(`[HANDLER] Started refreshing ${commandsArray.length} application (/) commands.`);

        let data: any;

        if (config.GUILD_ID) {
            // Register for a specific guild (instant updates)
            data = await rest.put(
                Routes.applicationGuildCommands(config.CLIENT_ID, config.GUILD_ID),
                { body: commandsArray },
            );
        } else {
            // Register globally (takes up to an hour)
            data = await rest.put(
                Routes.applicationCommands(config.CLIENT_ID),
                { body: commandsArray },
            );
        }

        console.log(`[HANDLER] Successfully reloaded ${data.length} application (/) commands.`);
    } catch (error) {
        console.error(error);
    }
};
