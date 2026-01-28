import React from 'react';
import { io } from 'socket.io-client';

export function useSocket({ setCurrentUser, setMessagesByChat, setContacts }) {
	const socketRef = React.useRef(null);

	React.useEffect(() => {
		const savedUser = localStorage.getItem('chatUser');

		const socket = io('http://localhost:3001', {
			auth: {
				user: savedUser ? JSON.parse(savedUser) : null,
			},
		});

		socketRef.current = socket;

		socket.on('user:init', user => {
			setCurrentUser(user);
			localStorage.setItem('chatUser', JSON.stringify(user));
		});

		socket.on('receive_message', ({ chatId, message }) => {
			setMessagesByChat(prev => ({
				...prev,
				[chatId]: [...(prev[chatId] || []), message],
			}));
		});

		// socket.on('messages:init', serverMessages => {
		// 	setMessagesByChat(prev => ({
		// 		...prev,
		// 		...serverMessages,
		// 	}));
		// });
		socket.on('messages:init', chats => {
			const map = {};

			chats.forEach(chat => {
				map[chat.id] = chat.messages;
			});

			setMessagesByChat(map);
		});

		socket.on('contacts:init', serverContacts => {
			setContacts(serverContacts);
		});

		socket.on('contacts:update', serverContacts => {
			setContacts(serverContacts);
		});

		socket.on('chat:messages', ({ chatId, messages }) => {
			setMessagesByChat(prev => ({
				...prev,
				[chatId]: messages,
			}));
		});

		return () => {
			socket.off();
			socket.disconnect();
		};
	}, [setContacts, setCurrentUser, setMessagesByChat]);

	return socketRef;
}
