import React from 'react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/data';

const SearchInput = () => {
    const { searchQuery, setSearchQuery } = useAppContext();

    return (
        <div className='py-4'>
            <div className='text-center'>
                <div className='inline-flex items-center justify-between px-3 py-1.5 rounded-full
                bg-primary ring-1 ring-slate-900/20 w-full'>
                    
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)} // live search
                        placeholder='Search here...'
                        className='border-none outline-none w-full text-sm bg-transparent'
                    />

                    <img src={assets.search} alt="search" className='w-5 h-5 ml-2' />
                </div>
            </div>
        </div>
    );
};

export default SearchInput;
