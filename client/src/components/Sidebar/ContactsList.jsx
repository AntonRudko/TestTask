import ContactItem from './ContactItem';

const ContactsList = ({ contacts, activeContactId, onSelectContact, messagesByChat, currentUser, onDeleteChat, pinnedChats, onPinChat, focusedIndex }) => {
	const getChatId = contactId => {
		if (!currentUser) return null;
		return [currentUser.id, contactId].sort().join(':');
	};

	const getLastMessage = contactId => {
		const chatId = getChatId(contactId);
		if (!chatId) return null;
		const messages = messagesByChat[chatId];
		if (!messages || messages.length === 0) return null;
		return messages[messages.length - 1].text;
	};

	const sorted = [...contacts].sort((a, b) => {
		const aPinned = pinnedChats.has(getChatId(a.id));
		const bPinned = pinnedChats.has(getChatId(b.id));
		return bPinned - aPinned;
	});

	return (
		<ul>
			{sorted.map((contact, index) => {
				const chatId = getChatId(contact.id);
				return (
					<ContactItem
						key={contact.id}
						{...contact}
						isActive={activeContactId === contact.id}
						isPinned={pinnedChats.has(chatId)}
						isFocused={index === focusedIndex}
						onClick={() => onSelectContact(contact)}
						lastMessage={getLastMessage(contact.id)}
						onDeleteChat={() => onDeleteChat(chatId)}
						onPinChat={() => onPinChat(chatId)}
					/>
				);
			})}
		</ul>
	);
};

export default ContactsList;
