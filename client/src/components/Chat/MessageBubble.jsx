const MessageBubble = ({ text, isMine, author, time }) => {
	return (
		<div
			className={`border border-solid border-[#f3f3f3] shadow-md max-w-[70%] 
				rounded-lg text-sm break-words break-all
        ${isMine ? 'self-end' : 'self-start'}`}>
			<div
				className={`px-3 py-1 text-xs font-medium flex justify-between items-center
          ${isMine ? 'bg-blue-500 text-white' : 'bg-gray-800 text-white'}
          rounded-t-lg`}>
				<span>{author}</span>
				<span className='opacity-70 pl-2'>{time}</span>
			</div>

			<div className='px-2 py-1 md:px-3 md:py-2 rounded-b-lg bg-white text-gray-900'>{text}</div>
		</div>
	);
};

export default MessageBubble;
