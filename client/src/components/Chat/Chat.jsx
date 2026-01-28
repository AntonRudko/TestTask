import ChatHeader from './ChatHeader';
import MessagesList from './MessagesList';
import MessageInput from './MessageInput';

const Chat = ({ activeContact, activeChatId, messages, socket, currentUser }) => {
	const handleSend = text => {
		if (!activeChatId || !text.trim()) return;

		socket.emit('send_message', {
			chatId: activeChatId,
			text,
		});
	};

	if (!activeContact) {
		return (
			<section className='flex-1 flex items-center justify-center bg-gray-50'>
				<span className='text-base md:text-xl text-gray-400'>Select a chat to start messaging</span>
			</section>
		);
	}

	return (
		<section className='flex-1 flex flex-col bg-gray-50'>
			<ChatHeader {...activeContact} />

			<div className='flex-1 overflow-y-auto'>
				<MessagesList messages={messages} currentUser={currentUser} />
			</div>

			<div className='border-t border-gray-200 p-2 md:p-3 bg-white'>
				<MessageInput onSend={handleSend} />
			</div>
		</section>
	);
};

export default Chat;
