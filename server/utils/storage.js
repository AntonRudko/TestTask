
import { randomUUID } from 'crypto';

const storage = new Map();

const createChat = (chatId, users = []) => {
	const chat = {
		id: chatId,
		messages: [],
		users: users,
	};
	storage.set(chatId, chat);
	return chat;
};

const getChat = chatId => {
	return storage.get(chatId);
};

const addMessage = (chatId, userId, text, author = '') => {
	let chat = storage.get(chatId);

	if (!chat) {
		chat = createChat(chatId, [userId]);
	}

	if (!chat.users.includes(userId)) {
		chat.users.push(userId);
	}

	const messageObj = {
		id: randomUUID(),
		authorId: userId,
		author,
		text,
		time: new Date().toLocaleTimeString([], {
			hour: '2-digit',
			minute: '2-digit',
		}),
	};

	chat.messages.push(messageObj);
	return messageObj;
};

const getMessages = chatId => {
	const chat = storage.get(chatId);
	return chat ? chat.messages : [];
};

const getAllChats = () => {
	return Array.from(storage.values());
};

const clearChat = chatId => {
	storage.delete(chatId);
};

const clearStorage = () => {
	storage.clear();
};

export { createChat, getChat, addMessage, getMessages, getAllChats, clearChat, clearStorage };
