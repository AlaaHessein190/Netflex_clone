import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLoaderData } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart } from "react-icons/fa";
import { addToFavorites } from "../redux/favoriteSlice";
import toast from "react-hot-toast";

const Movies = () => {
    const dispatch = useDispatch();
    const data = useLoaderData();
    const movies = data.data.data;

    const { year, rating, actor, sortBy, search } = useSelector(state => state.movies);
    const favorites = useSelector(state => state.favorite.favorites);

    const filteredMovies = movies
        .filter(movie => {
            if (!year) return true;
            const dateStr = movie.release_date;
            const yearInDate = dateStr.split('/')[2];
            return yearInDate === year;
        })
        .filter(movie => rating ? movie.vote_average.toString().includes(rating) : true)
        .filter(movie =>
            actor
                ? movie.casts.some(c => c.name.toUpperCase().includes(actor.toUpperCase()))
                : true
        )
        .filter(movie => {
            const title = (movie.original_title || movie.title || '').toLowerCase();
            return title.includes(search.toLowerCase());
        })
        .sort((a, b) => {
            if (sortBy === "rating-desc") return b.vote_average - a.vote_average;
            if (sortBy === "popularity-desc") return b.popularity - a.popularity;
            return 0;
        });

    return (
        <div className="grid grid-cols-1 sml:grid-cols-2 mdl:grid-cols-3 lgl:grid-cols-4 gap-4 p-4">
            {filteredMovies.length > 0 ? (
                filteredMovies.map((movie, index) => {
                    const isFavorite = favorites.some(fav => fav.id === movie.id);
                    return (
                        <motion.div
                            key={movie.id}
                            className="bg-white dark:bg-[#1f2937] rounded-2xl shadow p-4 hover:scale-105 transition"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="relative">
                                <button
                                    className={`absolute top-2 right-2 p-1 rounded-full transition
                                        ${isFavorite ? 'bg-red-500' : 'bg-white/80 hover:bg-red-500'}`}
                                    onClick={() => {
                                        if (!isFavorite) {
                                            dispatch(addToFavorites(movie));
                                            toast.success(`${movie.original_title} added to favorites!`);
                                        }
                                    }}
                                >
                                    <FaHeart className={`${isFavorite ? 'text-white' : 'text-black hover:text-white'} transition`} />
                                </button>

                                <img
                                    src={movie.poster_path}
                                    alt={movie.original_title}
                                    className="w-full h-64 object-cover rounded mb-2"
                                />
                            </div>
                            <h2 className="text-lg font-bold mb-1 dark:text-white">{movie.original_title}</h2>
                            <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-2">{movie.overview}</p>
                            <p className="text-red-400 font-semibold mb-1">Rating: {movie.vote_average} ⭐</p>
                            <p className="text-red-400">Release Date: {movie.release_date}</p>
                            <h4 className="font-semibold mt-2 dark:text-white">Casts:</h4>
                            <ul className="text-sm text-gray-700 dark:text-gray-300">
                                {movie.casts.slice(0, 5).map(cast => (
                                    <li key={cast.id}>
                                        {cast.name} as {cast.character}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    );
                })
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="col-span-full flex flex-col items-center justify-center text-center mt-12"
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/7486/7486800.png"
                        alt="No results"
                        className="w-28 h-28 mb-4 opacity-60"
                    />
                    <p className="text-xl font-semibold text-gray-600 dark:text-gray-300">
                        No movies found matching your filters or search.
                    </p>
                </motion.div>
            )}
        </div>
    );
};

export default Movies;
