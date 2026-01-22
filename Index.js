require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', () => {
    console.log(`✅ Official Bot ${client.user.tag} is online!`);
});

// Interaction Handler
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;
    
    if (interaction.commandName === 'quest') {
        const questCommand = require('./commands/quest.js');
        await questCommand.execute(interaction);
    }
});

client.login(process.env.DISCORD_TOKEN);
