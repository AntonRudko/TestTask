import { addMessage } from '../../utils/storage.js';
import { randomDelay } from '../../utils/randomDelay.js';

export const REVERSE_BOT_ID = 'reverse-bot';
const REVERSE_BOT_NAME = 'Reverse bot';

const reverseText = text => text.split('').reverse().join('');

export const handleReverseBot = async (chatId, text, emit) => {
	if (!chatId.endsWith(REVERSE_BOT_ID)) return;

	await randomDelay(3000);

	const message = addMessage(chatId, REVERSE_BOT_ID, reverseText(text), REVERSE_BOT_NAME);

	emit({
		chatId,
		message,
	});
};
