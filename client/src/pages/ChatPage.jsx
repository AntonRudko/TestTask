import React from 'react';

import Sidebar from '../components/Sidebar/Sidebar';
import Chat from '../components/Chat/Chat';

import { useSocket } from '../hooks/useSocket';

const ChatPage = () => {
	const [currentUser, setCurrentUser] = React.useState(null);

	const [messagesByChat, setMessagesByChat] = React.useState({});

	const [contacts, setContacts] = React.useState([]);

	const [activeContact, setActiveContact] = React.useState(null);

	const handleSelectContact = contact => {
		setActiveContact(contact);

		const chatId = [currentUser.id, contact.id].sort().join(':');
		socketRef.current.emit('join_chat', { chatId });
		socketRef.current.emit('get_chat_messages', { chatId });
	};

	const activeChatId = React.useMemo(() => {
		if (!currentUser || !activeContact) return null;
		return [currentUser.id, activeContact.id].sort().join(':');
	}, [currentUser, activeContact]);

	const activeMessages = messagesByChat[activeChatId] || [];

	const filteredContacts = contacts.filter(c => c.id !== currentUser?.id);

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
				activeChatId={activeContact?.id}
				onSelectContact={handleSelectContact}
				messagesByChat={messagesByChat}
				currentUser={currentUser}
			/>
		</div>
	);
};

export default ChatPage;
