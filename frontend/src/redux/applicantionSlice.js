// APPLICATION SLICE (manages applicants data in redux store)

import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
  name: "application",

  // initial state of application slice
  initialState: {
    applicants: [],  // stores array of all applicants for a job
  },
  reducers: {
    //actions
    // sets all applicants data (fetched from backend)
    setAllApplicants: (state, action) => {
      state.applicants = action.payload;
    },
  },
});

export const { setAllApplicants } = applicationSlice.actions;
export default applicationSlice.reducer;
