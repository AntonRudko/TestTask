import ContactItem from './ContactItem';

const ContactsList = ({ contacts, activeChatId, onSelectContact, messagesByChat, currentUser }) => {
	const getLastMessage = contactId => {
		if (!currentUser) return null;

		const chatId = [currentUser.id, contactId].sort().join(':');
		const messages = messagesByChat[chatId];

		if (!messages || messages.length === 0) return null;

		return messages[messages.length - 1].text;
	};

	return (
		<ul>
			{contacts.map(contact => (
				<ContactItem
					key={contact.id}
					{...contact}
					isActive={activeChatId?.endsWith(contact.id)}
					onClick={() => onSelectContact(contact)}
					lastMessage={getLastMessage(contact.id)}
				/>
			))}
		</ul>
	);
};

export default ContactsList;
