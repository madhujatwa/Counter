//Slice :it will help use to create actions.reducesr

import { createSlice } from "@reduxjs/toolkit";

const authSlice=createSlice({

    name:"auth",
    initialState:{
        isAuthenticate:false,
        user:null,

    },
    reducers:{
        login(state,action)
        {
            state.isAuthenticate=true;
            state.user=action.payload;
        },
        logout(state)
        {
            state.isAuthenticate=false;
            state.user=null;
        }
    }

})

 export const{login,logout}=authSlice.actions
 export default authSlice.reducer;