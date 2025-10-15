import { configureStore } from "@reduxjs/toolkit";
import appReducer from './appSlice';
import lightSliceReducer from './darkSlice'
import searchReducer from './appSlice'
import favoriteReducer from "./favoriteSlice";
const movies = configureStore({
    reducer: {
        movies: appReducer,
        lightMode: lightSliceReducer,
        search: searchReducer,
         favorite: favoriteReducer,
    }
});

export default movies;
