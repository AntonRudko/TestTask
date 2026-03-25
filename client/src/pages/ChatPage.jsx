import React from 'react';

import Sidebar from '../components/Sidebar/Sidebar';
import Chat from '../components/Chat/Chat';

import { useSocket } from '../hooks/useSocket';

const ChatPage = () => {
	const [currentUser, setCurrentUser] = React.useState(null);

	const [messagesByChat, setMessagesByChat] = React.useState({});

	const [contacts, setContacts] = React.useState([]);

	const [activeContact, setActiveContact] = React.useState(null);

	const [pendingDelete, setPendingDelete] = React.useState(null);
	const pendingDeleteRef = React.useRef(null);
	const searchRef = React.useRef(null);

	const [pinnedChats, setPinnedChats] = React.useState(new Set());

	const handlePinChat = chatId => {
		if (!chatId) return;
		setPinnedChats(prev => {
			const next = new Set(prev);
			if (next.has(chatId)) {
				next.delete(chatId);
			} else {
				next.add(chatId);
			}
			return next;
		});
	};

	const handleSelectContact = contact => {
		setActiveContact(contact);

		const chatId = [currentUser.id, contact.id].sort().join(':');
		socketRef.current.emit('join_chat', { chatId });
		socketRef.current.emit('get_chat_messages', { chatId });
	};

	const handleDeleteChat = chatId => {
		if (!chatId) return;

		if (pendingDeleteRef.current) {
			clearTimeout(pendingDeleteRef.current.timer);
			socketRef.current.emit('delete_chat', { chatId: pendingDeleteRef.current.chatId });
		}

		const backup = messagesByChat[chatId] || [];
		setMessagesByChat(prev => ({ ...prev, [chatId]: [] }));

		const timer = setTimeout(() => {
			socketRef.current.emit('delete_chat', { chatId });
			setPendingDelete(null);
			pendingDeleteRef.current = null;
		}, 5000);

		pendingDeleteRef.current = { chatId, backup, timer };
		setPendingDelete({ chatId });
	};

	const handleUndoDelete = () => {
		if (!pendingDeleteRef.current) return;
		clearTimeout(pendingDeleteRef.current.timer);
		const { chatId, backup } = pendingDeleteRef.current;
		setMessagesByChat(prev => ({ ...prev, [chatId]: backup }));
		pendingDeleteRef.current = null;
		setPendingDelete(null);
	};

	const activeChatId = React.useMemo(() => {
		if (!currentUser || !activeContact) return null;
		return [currentUser.id, activeContact.id].sort().join(':');
	}, [currentUser, activeContact]);

	const activeMessages = messagesByChat[activeChatId] || [];

	const filteredContacts = contacts.filter(c => c.id !== currentUser?.id);

	React.useEffect(() => {
		const onKey = e => {
			const ctrl = e.ctrlKey || e.metaKey;
			if (ctrl && e.key === 'f') {
				e.preventDefault();
				searchRef.current?.focus();
			}
			if (ctrl && e.key === 'p') {
				e.preventDefault();
				if (activeChatId) handlePinChat(activeChatId);
			}
			if (e.key === 'Escape' && pendingDeleteRef.current) {
				handleUndoDelete();
			}
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [activeChatId]);

	const socketRef = useSocket({
		setCurrentUser,
		setMessagesByChat,
		setContacts,
	});

	return (
		<div className='flex h-screen bg-gray-100'>
			<Chat
				activeContact={activeContact}
				activeChatId={activeChatId}
				messages={activeMessages}
				socket={socketRef.current}
				currentUser={currentUser}
			/>
			<Sidebar
				contacts={filteredContacts}
				activeContactId={activeContact?.id}
				onSelectContact={handleSelectContact}
				messagesByChat={messagesByChat}
				currentUser={currentUser}
				onDeleteChat={handleDeleteChat}
				pinnedChats={pinnedChats}
				onPinChat={handlePinChat}
				searchRef={searchRef}
			/>

			{pendingDelete && (
				<div className='fixed bottom-6 left-6 bg-gray-800 text-white rounded-lg shadow-lg overflow-hidden'>
					<div className='flex items-center gap-4 px-4 py-3'>
						<span className='text-sm'>Чат видалено</span>
						<button
							onClick={handleUndoDelete}
							className='text-blue-300 text-sm font-medium hover:text-blue-100'>
							Скасувати
						</button>
					</div>
					<div
						key={pendingDelete.chatId}
						className='h-1 bg-blue-400'
						style={{ animation: 'shrink 5s linear forwards' }}
					/>
				</div>
			)}
		</div>
	);
};

export default ChatPage;
