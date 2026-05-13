const TelegramBot = require('node-telegram-bot-api');

const token = '8756394946:AAFVp8KcOJt5DjIJstwYmVZ6FQPxyKcWAlM';

const bot = new TelegramBot(token, { polling: true });

bot.on('message', (msg) => {
    bot.sendMessage(msg.chat.id, 'البوت شغال 🔥');
});
