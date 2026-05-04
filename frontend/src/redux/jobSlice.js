// for managing job related state in redux (all jobs and single job details)

import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
  name: "job",
  // initial state for job data
  initialState: {
    allJobs: [], // stores list of all jobs
    allAdminJobs: [], //stores list of all admin jobs
    singleJob: null, // stores selected job details
    searchJobByText: "", // stores searched jobs
    allAppliedJobs: [], // store list of all applied jobs by students
    searchedQuery: "", // store the searched job
  },
  reducers: {
    //actions
    // action to set all jobs list
    setAllJobs: (state, action) => {
      state.allJobs = action.payload;
    },
    // action to set single job details
    setSingleJob: (state, action) => {
      state.singleJob = action.payload;
    },
    // action to set all admin jobs list
    setAllAdminJobs: (state, action) => {
      state.allAdminJobs = action.payload;
    },
    // action to update search text for filtering jobs
    setSearchJobByText: (state, action) => {
      state.searchJobByText = action.payload;
    },
    // action to set all applied jobs list
    setAllAppliedJobs: (state, action) => {
      state.allAppliedJobs = action.payload;
    },
    // action to set the searched job
    setSearchedQuery: (state, action) => {
      state.searchedQuery = action.payload;
    },
  },
});

export const {
  setAllJobs,
  setSingleJob,
  setAllAdminJobs,
  setSearchJobByText,
  setAllAppliedJobs,
  setSearchedQuery,
} = jobSlice.actions;
export default jobSlice.reducer;
