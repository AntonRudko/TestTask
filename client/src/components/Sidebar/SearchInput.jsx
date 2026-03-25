import React from 'react';

const SearchInput = React.forwardRef(({ value, onChange, setSearch }, ref) => {
	return (
		<div className='border border-solid border-[#f3f3f3] rounded-[10px] pl-[15px] pr-[30px] flex items-center'>
			<img src='./img/loupe.svg' alt='loupe' />

			<input
				ref={ref}
				onChange={onChange}
				type='text'
				id='searchInput'
				value={value}
				placeholder='Search...'
				className='w-full input'
			/>
			{value && (
				<img
					onClick={() => {
						setSearch('');
					}}
					src='./img/btn-remove.svg'
					alt='Clear'
					className='absolute right-4'
				/>
			)}
		</div>
	);
});

export default SearchInput;
