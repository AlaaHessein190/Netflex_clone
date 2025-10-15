import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearch } from '../redux/appSlice';

const Search = () => {
    const dispatch = useDispatch();
    const { search } = useSelector((state) => state.movies); // تأكدي من مكانها في store.js

    const handleChange = (e) => {
        dispatch(setSearch(e.target.value));
    };

    return (
        <div className='p-4 flex justify-center'>
            <div className='flex items-center gap-2'>
                <span className='text-lg font-semibold'>Search:</span>
                <input
                    type="text"
                    placeholder="Search movies..."
                    value={search}
                    onChange={handleChange}
                    className='border p-2 rounded w-[300px] text-black'
                />
            </div>
        </div>
    );
};

export default Search;
