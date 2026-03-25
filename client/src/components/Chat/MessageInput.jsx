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
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	};

	const handleInput = e => {
		const el = e.target;
		el.style.height = 'auto';
		el.style.height = Math.min(el.scrollHeight, 96) + 'px';
	};

	return (
		<div className='flex items-end gap-3'>
			<textarea
				id='messageInput'
				rows={1}
				value={value}
				placeholder='Type a message...'
				onChange={e => setValue(e.target.value)}
				onKeyDown={handleKeyDown}
				onInput={handleInput}
				className='input flex-1 px-3 py-2 resize-none overflow-hidden'
				style={{ maxHeight: '96px' }}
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
