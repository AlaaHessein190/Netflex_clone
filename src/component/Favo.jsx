import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromFavorites, clearFavorites } from '../redux/favoriteSlice';
import { useNavigate } from 'react-router-dom'; // استيراد useNavigate

const Favo = () => {
    const favorites = useSelector(state => state.favorite.favorites);
    const dispatch = useDispatch();
    const navigate = useNavigate(); // انشاء النفيجيت

    const handleBack = () => {
        navigate("/");
    };

    return (
        <div className="p-4 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Your Favorite Movies ❤️</h2>
            {favorites.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {favorites.map(movie => (
                        <div key={movie.id} className="bg-white dark:bg-[#1f2937] p-4 rounded shadow">
                            <img src={movie.poster_path} alt={movie.original_title} className="w-full h-60 object-cover rounded mb-2" />
                            <h3 className="font-semibold mb-1 dark:text-white">{movie.original_title}</h3>
                            <button
                                onClick={() => dispatch(removeFromFavorites(movie.id))}
                                className="text-red-500 mt-1 hover:underline"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex justify-center items-center min-h-[calc(100vh-150px)]">
                    <p className="text-gray-600 dark:text-gray-300 text-center text-lg">
                        No movies added to favorites yet.
                    </p>
                </div>
            )}

            {favorites.length > 0 && (
                <button
                    onClick={() => dispatch(clearFavorites())}
                    className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition block mx-auto"
                >
                    Clear All Favorites
                </button>
            )}

            <button
            
                onClick={handleBack}
                className="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition block mx-auto"
            >
                Back to Home
            </button>
        </div>
    );
};

export default Favo;
