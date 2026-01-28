import { useState } from 'react';
import { FiSend } from 'react-icons/fi';

const MessageInput = ({ onSend }) => {
	const [value, setValue] = useState('');

	const handleSend = () => {
		const text = value.trim();
		if (!text) return;

		onSend?.(text);
		setValue('');
	};

	const handleKeyDown = e => {
		if (e.key === 'Enter') {
			e.preventDefault();
			handleSend();
		}
	};

	return (
		<div className='flex items-center gap-3'>
			<input
				id='messageInput'
				type='text'
				value={value}
				placeholder='Type a message...'
				onChange={e => setValue(e.target.value)}
				onKeyDown={handleKeyDown}
				className='input flex-1 px-3 py-2'
			/>

			<button
				type='button'
				onClick={handleSend}
				className='
				flex items-center justify-center px-2 py-2 md:px-4 md:py-2 text-white
          	bg-blue-500 rounded-md hover:bg-blue-600 disabled:opacity-50'
				disabled={!value.trim()}>
				<FiSend className='w-5 h-5 md:w-6 md:h-6' />
			</button>
		</div>
	);
};

export default MessageInput;
