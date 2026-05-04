// for managing company related state in redux (single company, list, search)

import { createSlice } from "@reduxjs/toolkit";

const companySlice = createSlice({
  name: "company",
  // initial state for company data management
  initialState: {
    singleCompany: null,  // stores selected company details
    companies: [],   // stores all companies list
    searchCompanyByText: "",  // stores search input for filtering companies
  },
  reducers: {
    //actions
    // action to set single company details
    setSingleCompany: (state, action) => {
      state.singleCompany = action.payload;
    },
    // action to set all companies list
    setCompanies: (state, action) => {
      state.companies = action.payload;
    },
    // action to update search text for filtering companies
    setSearchCompanyByText: (state, action) => {
      state.searchCompanyByText = action.payload;
    },
  },
});

export const { setSingleCompany, setCompanies, setSearchCompanyByText } = companySlice.actions;
export default companySlice.reducer;
