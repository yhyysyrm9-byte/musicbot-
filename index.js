const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const play = require('play-dl');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const TOKEN = 'MTUwODE0MDcyODc4NDUyMzQxNg.GWwgF1.k1SLidl9kREpxMnAEvirQOhosZ91VlgXQl3ogk';

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async message => {
    if (message.author.bot) return;

    if (message.content.startsWith('!play ')) {
        const query = message.content.slice(6);

        const voiceChannel = message.member.voice.channel;

        if (!voiceChannel) {
            return message.reply('ادخل روم صوتي أول');
        }

        const connection = joinVoiceChannel({
            channelId: voiceChannel.id,
            guildId: voiceChannel.guild.id,
            adapterCreator: voiceChannel.guild.voiceAdapterCreator
        });

        const stream = await play.stream(query);

        const resource = createAudioResource(stream.stream, {
            inputType: stream.type
        });

        const player = createAudioPlayer();

        connection.subscribe(player);

        player.play(resource);

        message.reply(`شغلت: ${query}`);
    }
});

client.login(TOKEN);