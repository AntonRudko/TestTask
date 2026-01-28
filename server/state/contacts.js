const staticContacts = [
	{
		id: 'echo-bot',
		name: 'Echo Bot',
		about: 'Replies to any message with the same message',
		avatar: './img/avatars/3-avatar.jpg',
		online: true,
	},
	{
		id: 'reverse-bot',
		name: 'Reverse Bot',
		about: 'Replies to any message with the same message, but reversed',
		avatar: './img/avatars/4-avatar.jpeg',
		online: true,
	},
	{
		id: 'spam-bot',
		name: 'Spam Bot',
		about: 'Every 10-120 seconds, writes something in the chat',
		avatar: './img/avatars/2-avatar.jpg',
		online: true,
	},
	{
		id: 'ignore-bot',
		name: 'Ignore Bot',
		about: 'Simply ignores everything, writes nothing',
		avatar: '',
		online: true,
	},
];

const contacts = new Map();

staticContacts.forEach(c => {
	contacts.set(c.id, { ...c });
});

const onlineUsers = new Map();

export const createContact = user => {
	const existing = contacts.get(user.id);

	contacts.set(user.id, {
		id: user.id,
		name: user.name,
		about: 'I am Steve',
		avatar: '',
		online: true,
		...existing,
	});
};

export const addOnlineSocket = (userId, socketId) => {
	const set = onlineUsers.get(userId) || new Set();
	set.add(socketId);
	onlineUsers.set(userId, set);

	const contact = contacts.get(userId);
	if (contact) contact.online = true;
};

export const removeOnlineSocket = (userId, socketId) => {
	const set = onlineUsers.get(userId);
	if (!set) return;

	set.delete(socketId);

	if (set.size === 0) {
		onlineUsers.delete(userId);
		const contact = contacts.get(userId);
		if (contact) contact.online = false;
	}
};

export const getContacts = () => Array.from(contacts.values());
