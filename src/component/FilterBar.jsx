import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import {  setYear, setRating, setActor, setSortBy, resetFilters } from "../redux/appSlice";

const FilterBar = () => {
  const years = [];
for (let y = 2025; y >= 1996; y--) {
    years.push(y);
}

    const dispatch = useDispatch();

    // جلب القيم الحالية من الـ store
    const {  year, rating, actor, sortBy } = useSelector(state => state.movies);

    return (
        <div className="flex flex-wrap gap-4 p-4 pt-10 mb-4 justify-center">

            

           <select
                value={year}
                onChange={e => dispatch(setYear(e.target.value))}
                className="border p-2 rounded w-full md:w-48 text-black"
            >
                <option value="">All Years</option>
                {years.reverse().map(y => (
                    <option key={y} value={y}>{y}</option>
                ))}
            </select>

            <input
                type="number"
                placeholder="Min Rating"
                value={rating}
                onChange={(e) => dispatch(setRating(e.target.value))}
                className="border rounded px-3 py-2"
            />

            <input
                type="text"
                placeholder="Actor Name"
                value={actor}
                onChange={(e) => dispatch(setActor(e.target.value))}
                className="border rounded px-3 py-2"
            />

            <select
                value={sortBy}
                onChange={(e) => dispatch(setSortBy(e.target.value))}
                className="border rounded px-3 py-2 text-black"
            >
                <option value="">Sort By</option>
                <option value="rating-desc">Top Rated</option>
                <option value="popularity-desc">Most Popular</option>
            </select>

            <button
                onClick={() => dispatch(resetFilters())}
                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition"
            >
                Reset Filters
            </button>
        </div>
    );
};

export default FilterBar;
