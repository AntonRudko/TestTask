export const IGNORE_BOT_ID = 'ignore-bot';

export const handleIgnoreBot = chatId => {
	if (!chatId.endsWith(IGNORE_BOT_ID)) return;
};
