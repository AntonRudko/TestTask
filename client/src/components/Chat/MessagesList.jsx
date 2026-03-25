import React from 'react';

import MessageBubble from './MessageBubble';

const MessagesList = ({ messages = [], currentUser }) => {
	const bottomRef = React.useRef(null);

	React.useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages]);

	return (
		<div className='flex flex-col gap-2 md:gap-4 px-1 py-2 md:px-4 md:py-3'>
			{messages.map(message => (
				<MessageBubble
					key={`${message.id}-${message.time}`}
					{...message}
					isMine={message.authorId === currentUser?.id}
				/>
			))}
			<div ref={bottomRef} />
		</div>
	);
};

export default MessagesList;
