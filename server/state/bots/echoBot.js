import { addMessage } from '../../utils/storage.js';
import { randomDelay } from '../../utils/randomDelay.js';

export const ECHO_BOT_ID = 'echo-bot';
const ECHO_BOT_NAME = 'Echo bot';

export const handleEchoBot = async (chatId, text, emit) => {
	if (!chatId.endsWith(ECHO_BOT_ID)) return;

	await randomDelay(1000);

	const message = addMessage(chatId, ECHO_BOT_ID, text, ECHO_BOT_NAME);

	emit({
		chatId,
		message,
	});
};
