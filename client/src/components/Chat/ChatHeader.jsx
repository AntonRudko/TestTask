const ChatHeader = ({ name, about, avatar, online }) => {
	return (
		<header
			className='flex items-center gap-3 px-3 py-2
				md:px-6 md:py-4 md:gap-4 bg-[#c8d4df] border-b border-solid border-[#f3f3f3]'>
			<img
				src={avatar || './img/avatars/default-avatar.jpg'}
				alt={name + ' avatar'}
				className='w-12 h-12
					md:w-16 md:h-16 rounded-md object-cover'
			/>

			<div className='flex-1 flex flex-col gap-1 md:gap-0'>
				<div className='flex items-center gap-2'>
					<div className='text-base md:text-xl font-semibold text-gray-800'>{name}</div>
					{about ? (
						<p className='text-sm md:text-base text-green-500  '>{online ? 'online' : ''}</p>
					) : (
						''
					)}
				</div>
				{!about ? (
					<p className='text-sm md:text-base text-green-500'>{online ? 'online' : ''}</p>
				) : (
					''
				)}
				<p className='text-xs md:text-lg text-gray-600'>{about}</p>
			</div>
		</header>
	);
};

export default ChatHeader;
