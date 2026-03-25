import React from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { BsPin, BsPinFill } from 'react-icons/bs';

const PANEL_WIDTH = 128;
const SWIPE_THRESHOLD = 40;

const ContactItem = ({ online, name, lastMessage, avatar, isActive, isPinned, isFocused, onClick, onDeleteChat, onPinChat }) => {
	const [offsetX, setOffsetX] = React.useState(0);
	const [revealed, setRevealed] = React.useState(false);
	const dragRef = React.useRef({ startX: 0, startY: 0, startOffset: 0, moved: false });

	const closeSwipe = React.useCallback(() => {
		setRevealed(false);
		setOffsetX(0);
	}, []);

	React.useEffect(() => {
		if (!revealed) return;
		document.addEventListener('click', closeSwipe);
		return () => document.removeEventListener('click', closeSwipe);
	}, [revealed, closeSwipe]);

	const handleContextMenu = e => {
		e.preventDefault();
		if (revealed) {
			closeSwipe();
		} else {
			setRevealed(true);
			setOffsetX(-PANEL_WIDTH);
		}
	};

	const handleTouchStart = e => {
		dragRef.current = {
			startX: e.touches[0].clientX,
			startY: e.touches[0].clientY,
			startOffset: revealed ? -PANEL_WIDTH : 0,
			moved: false,
		};
	};

	const handleTouchMove = e => {
		const dx = e.touches[0].clientX - dragRef.current.startX;
		const dy = e.touches[0].clientY - dragRef.current.startY;
		if (Math.abs(dx) < Math.abs(dy)) return;
		if (Math.abs(dx) > 5) dragRef.current.moved = true;
		setOffsetX(Math.min(0, Math.max(-PANEL_WIDTH, dragRef.current.startOffset + dx)));
	};

	const handleTouchEnd = e => {
		const dx = e.changedTouches[0].clientX - dragRef.current.startX;
		const final = Math.min(0, Math.max(-PANEL_WIDTH, dragRef.current.startOffset + dx));
		if (final < -SWIPE_THRESHOLD) {
			setRevealed(true);
			setOffsetX(-PANEL_WIDTH);
		} else {
			setRevealed(false);
			setOffsetX(0);
		}
	};

	const handleClick = () => {
		if (dragRef.current.moved) {
			dragRef.current.moved = false;
			return;
		}
		if (revealed) {
			closeSwipe();
			return;
		}
		onClick();
	};

	return (
		<li className='relative overflow-hidden border-y border-solid border-[#f3f3f3]'>
			<div className='absolute right-0 top-0 bottom-0 flex' style={{ width: PANEL_WIDTH }}>
				<div
					className={`flex-1 flex items-center justify-center cursor-pointer ${isPinned ? 'bg-amber-400' : 'bg-blue-500'}`}
					onClick={e => {
						e.stopPropagation();
						onPinChat();
						closeSwipe();
					}}>
					{isPinned ? (
						<BsPinFill className='text-white text-xl' />
					) : (
						<BsPin className='text-white text-xl' />
					)}
				</div>
				<div
					className='flex-1 flex items-center justify-center bg-red-500 cursor-pointer'
					onClick={e => {
						e.stopPropagation();
						onDeleteChat();
						closeSwipe();
					}}>
					<FiTrash2 className='text-white text-xl' />
				</div>
			</div>

			<div
				className={`flex gap-3 px-4 py-3 cursor-pointer select-none hover:bg-gray-100 ${isActive || isFocused ? 'bg-gray-100' : 'bg-white'}`}
				style={{
					transform: `translateX(${offsetX}px)`,
					transition: 'transform 0.2s ease',
				}}
				onClick={handleClick}
				onContextMenu={handleContextMenu}
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
				onTouchEnd={handleTouchEnd}>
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

				<div className='min-w-0 flex items-center gap-1'>
					<div className='min-w-0'>
						<div className='text-sm md:text-base font-medium text-gray-900 truncate flex items-center gap-1'>
							{isPinned && <BsPinFill className='text-amber-400 text-xs flex-shrink-0' />}
							{name}
						</div>
						<div className='text-xs md:text-sm text-gray-500 truncate'>{lastMessage || '...'}</div>
					</div>
				</div>
			</div>
		</li>
	);
};

export default ContactItem;
