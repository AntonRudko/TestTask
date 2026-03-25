import { createUser, getUserBySocketId, removeUser } from './state/users.js';
import { addMessage, getAllChats, getMessages, clearChat } from './utils/storage.js';
import {
	createContact,
	addOnlineSocket,
	removeOnlineSocket,
	getContacts,
} from './state/contacts.js';

import { handleReverseBot } from './state/bots/reverseBot.js';
import { handleIgnoreBot } from './state/bots/ignoreBot.js';
import { handleEchoBot } from './state/bots/echoBot.js';
import { startSpamBot, registerSpamChat } from './state/bots/spamBot.js';

let spamBotStarted = false;

export const initSocket = io => {
	if (!spamBotStarted) {
		startSpamBot(payload => {
			io.to(payload.chatId).emit('receive_message', payload);
		});
		spamBotStarted = true;
	}

	io.on('connection', socket => {
		const existingUser = socket.handshake.auth?.user;
		const user = createUser(socket.id, existingUser);

		createContact(user);
		addOnlineSocket(user.id, socket.id);

		socket.emit('user:init', user);
		socket.emit('contacts:init', getContacts());

		socket.broadcast.emit('contacts:update', getContacts());

		socket.emit('messages:init', getAllChats());

		registerSpamChat(user.id + ':spam-bot');

		socket.on('send_message', ({ chatId, text }) => {
			if (!chatId || !text?.trim()) return;

			const currentUser = getUserBySocketId(socket.id);

			if (!currentUser) {
				console.error('User not found for socket:', socket.id);
				return;
			}

			const message = addMessage(chatId, currentUser.id, text, currentUser.name);

			io.to(chatId).emit('receive_message', {
				chatId,
				message,
			});

			handleEchoBot(chatId, text, payload => {
				io.to(chatId).emit('receive_message', payload);
			});

			handleReverseBot(chatId, text, payload => {
				io.to(chatId).emit('receive_message', payload);
			});

			handleIgnoreBot(chatId);
		});

		socket.on('join_chat', ({ chatId }) => {
			socket.join(chatId);
		});

		socket.on('delete_chat', ({ chatId }) => {
			clearChat(chatId);
		});

		socket.on('get_chat_messages', ({ chatId }) => {
			const messages = getMessages(chatId);

			socket.emit('chat:messages', {
				chatId,
				messages,
			});
		});

		socket.on('disconnect', () => {
			const user = getUserBySocketId(socket.id);
			if (!user) return;
			removeOnlineSocket(user.id, socket.id);
			io.emit('contacts:update', getContacts());
			removeUser(socket.id);
		});
	});
};
