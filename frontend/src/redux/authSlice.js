// for user's authentication and profile information

import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  // initial state for authentication data
  initialState: {
    loading: false,
    user: null,
  },
  reducers: {
    //actions
    // action to set loading state during async operations
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    // action to store/update logged-in user data
    setUser: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const { setLoading, setUser} = authSlice.actions;
export default authSlice.reducer;
