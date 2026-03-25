import React from 'react';
import { io } from 'socket.io-client';

export function useSocket({ setCurrentUser, setMessagesByChat, setContacts }) {
	const socketRef = React.useRef(null);

	React.useEffect(() => {
		const savedUser = localStorage.getItem('chatUser');

		const socket = io(process.env.REACT_APP_SERVER_URL || 'http://localhost:3001', {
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

		socket.on('connect_error', err => {
			console.error('Socket connection error:', err.message);
		});

		return () => {
			socket.off('user:init');
			socket.off('receive_message');
			socket.off('messages:init');
			socket.off('contacts:init');
			socket.off('contacts:update');
			socket.off('chat:messages');
			socket.off('connect_error');
			socket.disconnect();
		};
	}, [setContacts, setCurrentUser, setMessagesByChat]);

	return socketRef;
}
