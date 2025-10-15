import { createSlice } from "@reduxjs/toolkit";





const initialState = {
   darkMode: localStorage.getItem("lightMode") !== null ? JSON.parse(localStorage.getItem("lightMode")) : true,

}
export const darkslice = createSlice({
    name:'lightMode',
    //state
    initialState,
           
       

    //reducer
    reducers:{
       toggleLightMode: (state) => {
            state.lightMode = !state.lightMode;
            localStorage.setItem("lightMode", JSON.stringify(state.lightMode));
        }

       
        
        
    }
})

export const {toggleLightMode } = darkslice.actions;
export default darkslice.reducer;