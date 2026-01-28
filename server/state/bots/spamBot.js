import { addMessage } from '../../utils/storage.js';
import { randomDelay } from '../../utils/randomDelay.js';

export const SPAM_BOT_ID = 'spam-bot';
const SPAM_BOT_NAME = 'Spam bot';

const spamMessages = [
	'Buy now!',
	'Limited offer!',
	'🔥 HOT DEAL 🔥',
	'Click the link!',
	'Best price today!',
	'You won a prize!',
];

const spamChats = new Set();

export const registerSpamChat = chatId => {
	if (chatId.endsWith('spam-bot')) {
		spamChats.add(chatId);
	}
};

const getRandomMessage = () => spamMessages[Math.floor(Math.random() * spamMessages.length)];

export const startSpamBot = emit => {
	const loop = async () => {
		const delay = Math.floor(Math.random() * (120000 - 10000 + 1)) + 10000;

		await randomDelay(delay);

		for (const chatId of spamChats) {
			const message = addMessage(chatId, SPAM_BOT_ID, getRandomMessage(), SPAM_BOT_NAME);
			emit({ chatId, message });
		}

		loop();
	};

	loop();
};
