import React from 'react';

import ContactsList from './ContactsList';
import SearchInput from './SearchInput';

const Sidebar = ({ contacts, activeChatId, onSelectContact, messagesByChat, currentUser }) => {
	const [filter, setFilter] = React.useState('online');

	const [search, setSearch] = React.useState('');

	const filteredContacts = contacts
		.filter(c => (filter === 'online' ? c.online : true))
		.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

	const onChangeSearchInput = e => {
		setSearch(e.target.value);
	};

	return (
		<aside className='w-20 md:w-80 bg-white flex flex-col border-l border-solid border-[#f3f3f3]'>
			<div className='hidden md:flex border-gray-200'>
				<button
					onClick={() => setFilter('online')}
					className={`button flex-1 py-3 text-sm ${
						filter === 'online' ? 'bg-gray-100 font-medium' : 'text-gray-500'
					}`}>
					Online
				</button>
				<button
					onClick={() => setFilter('all')}
					className={`button flex-1 py-3 text-sm ${
						filter === 'all' ? 'bg-gray-100 font-medium' : 'text-gray-500'
					}`}>
					All
				</button>
			</div>

			<div className='flex-1 overflow-y-auto'>
				<ContactsList
					contacts={filteredContacts}
					activeChatId={activeChatId}
					onSelectContact={onSelectContact}
					messagesByChat={messagesByChat}
					currentUser={currentUser}
				/>
			</div>

			<div className='hidden md:block p-3 '>
				<SearchInput value={search} onChange={onChangeSearchInput} setSearch={setSearch} />
			</div>
		</aside>
	);
};

export default Sidebar;
