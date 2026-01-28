const ContactItem = ({ online, name, lastMessage, avatar, isActive, onClick }) => {
	return (
		<li
			onClick={onClick}
			className={`
		flex gap-3 px-4 py-3 cursor-pointer border-y border-solid border-[#f3f3f3]
        hover:bg-gray-100 ${isActive ? 'bg-gray-100' : ''}`}>
			<div className='relative flex-shrink-0'>
				<img
					src={avatar || './img/avatars/default-avatar.jpg'}
					alt='avatar icon'
					className='w-11 h-11 rounded-full object-cover'
				/>
				{online && (
					<span className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-solid border border-white rounded-full' />
				)}
			</div>

			<div className='min-w-0'>
				<div className='text-sm md:text-base font-medium text-gray-900 truncate'>{name}</div>
				<div className='text-xs md:text-sm text-gray-500 truncate'>
					{lastMessage || '...'}
				</div>
			</div>
		</li>
	);
};

export default ContactItem;
