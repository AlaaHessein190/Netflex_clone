import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    favorites: JSON.parse(localStorage.getItem("favorites")) || []
};

const favoriteSlice = createSlice({
    name: "favorite",
    initialState,
    reducers: {
        addToFavorites: (state, action) => {
            const exists = state.favorites.find(movie => movie.id === action.payload.id);
            if (!exists) {
                state.favorites.push(action.payload);
                localStorage.setItem("favorites", JSON.stringify(state.favorites));
            }
        },
        removeFromFavorites: (state, action) => {
            state.favorites = state.favorites.filter(movie => movie.id !== action.payload);
            localStorage.setItem("favorites", JSON.stringify(state.favorites));
        },
        clearFavorites: (state) => {
            state.favorites = [];
            localStorage.setItem("favorites", JSON.stringify([]));
        }
    }
});

export const { addToFavorites, removeFromFavorites, clearFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;
