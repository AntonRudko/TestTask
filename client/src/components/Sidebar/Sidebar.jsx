import React from 'react';

import ContactsList from './ContactsList';
import SearchInput from './SearchInput';

const Sidebar = ({ contacts, activeContactId, onSelectContact, messagesByChat, currentUser, onDeleteChat, pinnedChats, onPinChat, searchRef }) => {
	const [filter, setFilter] = React.useState('online');
	const [search, setSearch] = React.useState('');
	const [focusedIndex, setFocusedIndex] = React.useState(-1);

	const filteredContacts = contacts
		.filter(c => (filter === 'online' ? c.online : true))
		.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

	const onChangeSearchInput = e => {
		setSearch(e.target.value);
	};

	React.useEffect(() => {
		setFocusedIndex(-1);
	}, [search, filter]);

	React.useEffect(() => {
		const onKey = e => {
			if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;

			if (e.key === 'ArrowDown') {
				e.preventDefault();
				setFocusedIndex(i => Math.min(i + 1, filteredContacts.length - 1));
			} else if (e.key === 'ArrowUp') {
				e.preventDefault();
				setFocusedIndex(i => Math.max(i - 1, 0));
			} else if (e.key === 'Enter' && focusedIndex >= 0) {
				onSelectContact(filteredContacts[focusedIndex]);
			}
		};
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [filteredContacts, focusedIndex, onSelectContact]);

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
					activeContactId={activeContactId}
					onSelectContact={onSelectContact}
					messagesByChat={messagesByChat}
					currentUser={currentUser}
					onDeleteChat={onDeleteChat}
					pinnedChats={pinnedChats}
					onPinChat={onPinChat}
					focusedIndex={focusedIndex}
				/>
			</div>

			<div className='hidden md:block p-3 '>
				<SearchInput ref={searchRef} value={search} onChange={onChangeSearchInput} setSearch={setSearch} />
			</div>
		</aside>
	);
};

export default Sidebar;
