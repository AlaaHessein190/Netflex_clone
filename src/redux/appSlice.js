import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    filters: [],
    year: '',
    rating: '',
    actor: '',
    sortBy: '',
 search: '',

}


const appSlice = createSlice({
    name: 'movies',
    initialState,



    reducers:{
    setGenre: (state, action) => { state.genre = action.payload; },
    setYear: (state, action) => { state.year = action.payload; },
    setRating: (state, action) => { state.rating = action.payload; },
    setActor: (state, action) => { state.actor = action.payload; },
    setSortBy: (state, action) => { state.sortBy = action.payload; },
    resetFilters: () => ({ ...initialState }),
    setSearch: (state, action) => {
            state.search = action.payload;
        }



    },
});
export const {setGenre,setYear,setRating,setActor,setSortBy,resetFilters,setSearch} = appSlice.actions;
export default appSlice.reducer;