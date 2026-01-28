import { addMessage } from '../../utils/storage.js';
import { randomDelay } from '../../utils/randomDelay.js';

export const REVERSE_BOT_ID = 'reverse-bot';
const REVERSE_BOT_NAME = 'Reverse bot';

const reverseText = text => text.split('').reverse().join('');

export const handleReverseBot = (chatId, text, emit) => {
	if (!chatId.endsWith(REVERSE_BOT_ID)) return;

	randomDelay(3000).then(() => {
		const message = addMessage(chatId, REVERSE_BOT_ID, reverseText(text), REVERSE_BOT_NAME);

		emit({
			chatId,
			message,
		});
	});
};
